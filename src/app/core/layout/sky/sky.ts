import { afterNextRender, Component, DestroyRef, effect, ElementRef, inject, viewChild } from '@angular/core';
import { ThemeService } from '../../theme/theme.service';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  color: string;
  phase: number;
  speed: number;
  amp: number;
  glint: boolean;
}

interface Layer {
  /** Fraction of the page scroll this layer follows: far stars barely move, near ones drift more. */
  f: number;
  stars: Star[];
}

/** A grain of the Milky Way that twinkles live; the rest of the band is painted once. */
interface Mote {
  /** Position inside the particle bitmap: share of its width, and px from its top. */
  fx: number;
  cy: number;
  color: string;
  alpha: number;
  phase: number;
  speed: number;
  size: number;
}

interface Milky {
  bitmap: HTMLCanvasElement;
  grain: HTMLCanvasElement;
  height: number;
  motes: Mote[];
}

interface Shooting {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

/** Real star colours by temperature (RGB, share of stars): most look white or blue-white. */
const TEMPERATURES: ReadonlyArray<readonly [string, number]> = [
  ['rgb(155,176,255)', 0.14],
  ['rgb(202,215,255)', 0.24],
  ['rgb(248,247,255)', 0.34],
  ['rgb(255,244,232)', 0.16],
  ['rgb(255,210,161)', 0.1],
  ['rgb(255,190,120)', 0.02],
];

const LAYERS = [
  { f: 0.04, share: 0.5, size: 0.8 },
  { f: 0.1, share: 0.33, size: 1 },
  { f: 0.22, share: 0.17, size: 1.15 },
];

/** How much of the scroll the Milky Way follows; it is the farthest thing in the sky. */
const MILKY_FOLLOW = 0.05;
/** The Milky Way sits low in the sky, below the hero where the solar system lives (share of viewport height). */
const MILKY_DROP = 0.55;
/** Empty margin above the painted band inside the bitmap, so its glow fades out instead of being cut by the edge. */
const MILKY_PAD = 0.3;
/** The soft gradient glow is only a faint backdrop for the particles. */
const MILKY_GLOW = 0.35;
/** Resolution of the particle bitmap, so every grain stays a crisp 1px dot. */
const MILKY_SHARP = 1;
/** Particles painted for a 1440x900 screen; other sizes scale with their area. */
const MILKY_GRAINS = 12000;
const FRAME_MS = 32;

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function pickColor(): string {
  let roll = Math.random();
  for (const [color, share] of TEMPERATURES) {
    roll -= share;
    if (roll <= 0) return color;
  }
  return TEMPERATURES[2][0];
}

/** Night sky behind the whole page: Milky Way, twinkling stars in three depths and the odd shooting star. */
@Component({
  selector: 'app-sky',
  template: `<canvas
    #canvas
    class="pointer-events-none fixed inset-0 z-0 h-full w-full"
    [class.hidden]="theme.theme() === 'light'"
    aria-hidden="true"
  ></canvas>`,
})
export class Sky {
  protected readonly theme = inject(ThemeService);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  private ctx!: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private layers: Layer[] = [];
  private milky: Milky | null = null;
  private shooting: Shooting | null = null;
  private nextShooting = 0;
  private last = 0;
  private frame = 0;
  private active = false;
  private ready = false;
  private resizeTimer = 0;
  private readonly reduceMotion =
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    afterNextRender(() => {
      this.ready = true;
      this.ctx = this.canvas().nativeElement.getContext('2d')!;
      this.build();

      const onScroll = () => this.reduceMotion && this.requestStill();
      const onResize = () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = window.setTimeout(() => {
          this.build();
          this.sync();
        }, 200);
      };
      const onVisibility = () => this.sync();

      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);
      this.destroyRef.onDestroy(() => {
        this.stop();
        clearTimeout(this.resizeTimer);
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
      });

      this.sync();
    });

    // The dark sky only makes sense on the dark theme; pause it on the light one.
    effect(() => {
      this.theme.theme();
      if (this.ready) this.sync();
    });
  }

  private sync(): void {
    const show = this.theme.theme() === 'dark' && !document.hidden;
    if (!show) return this.stop();
    if (this.reduceMotion) return this.requestStill();
    if (!this.active) {
      this.active = true;
      this.nextShooting = performance.now() + 4000;
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private stop(): void {
    this.active = false;
    cancelAnimationFrame(this.frame);
  }

  private requestStill(): void {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame((t) => this.draw(t));
  }

  private readonly tick = (t: number): void => {
    if (!this.active) return;
    if (t - this.last >= FRAME_MS) {
      this.last = t;
      this.draw(t);
    }
    this.frame = requestAnimationFrame(this.tick);
  };

  private build(): void {
    const canvas = this.canvas().nativeElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rect = canvas.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    canvas.width = Math.round(this.width * dpr);
    canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const total = Math.round((this.width * this.height) / 2600);
    this.layers = LAYERS.map((layer) => ({
      f: layer.f,
      stars: Array.from({ length: Math.round(total * layer.share) }, () => this.star(layer.size)),
    }));
    // Only the five brightest stars get diffraction spikes, like the few that really stand out at night.
    this.layers
      .flatMap((layer) => layer.stars)
      .sort((a, b) => b.r - a.r)
      .slice(0, 5)
      .forEach((star) => (star.glint = true));
    this.milky = this.buildMilky();
  }

  private star(scale: number): Star {
    // Brightness follows a steep power law: a sea of faint stars and a handful of bright ones.
    const r = (0.35 + Math.pow(Math.random(), 9) * 1.7) * scale;
    return {
      x: rand(0, this.width),
      y: rand(0, this.height),
      r,
      alpha: Math.min(1, 0.25 + r * 0.45 + Math.random() * 0.2),
      color: pickColor(),
      phase: rand(0, 6.28),
      speed: rand(0.0008, 0.004),
      amp: rand(0.15, 0.45),
      glint: false,
    };
  }

  /**
   * The Milky Way is soft and never changes, so it is painted once into bitmaps and only moved.
   * The glow is painted at low resolution: stacking many faint layers in an 8-bit canvas leaves per-pixel noise,
   * and stretching a small bitmap smooths it out. The tiny stars go in a separate sharp bitmap.
   */
  private buildMilky(): Milky {
    const scale = 0.4;
    const bw = Math.ceil(this.width * scale);
    const pad = this.height * MILKY_PAD * scale;
    const bh = Math.ceil(this.height * 1.5 * scale + pad);
    const bitmap = document.createElement('canvas');
    bitmap.width = bw;
    bitmap.height = bh;
    const c = bitmap.getContext('2d')!;
    c.translate(0, pad);

    // Centre line of the band: lower left to upper right, with a gentle bend.
    const line = (t: number) => ({
      x: t * bw,
      y: (0.9 - t * 0.78) * this.height * scale + Math.sin(t * 3.2) * this.height * 0.05 * scale,
    });
    const spread = this.height * 0.1 * scale;

    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 280; i++) {
      const t = rand(-0.1, 1.1);
      const p = line(t);
      const off = gauss() * spread;
      const radius = rand(0.05, 0.16) * this.height * scale;
      const core = 1 - Math.min(1, Math.abs(t - 0.55) / 0.5);
      // Site palette along the band: teal at the ends, accent orange in the middle, some blobs blended.
      const warm = Math.min(1, Math.max(0, core * 1.15 + rand(-0.3, 0.3)));
      const tint = `${Math.round(111 + (224 - 111) * warm)},${Math.round(184 + (121 - 184) * warm)},${Math.round(176 + (79 - 176) * warm)}`;
      const a = rand(0.02, 0.05) * (0.5 + core) * MILKY_GLOW;
      const x = p.x + off * 0.5;
      const y = p.y + off;
      const g = c.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, `rgba(${tint},${a})`);
      g.addColorStop(1, `rgba(${tint},0)`);
      c.fillStyle = g;
      c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }

    // Soft colour clouds that tie the sky to the site palette.
    for (const [x, y, tint] of [
      [0.74, 0.62, '224,121,79'],
      [0.2, 0.25, '111,184,176'],
      [0.9, 0.28, '111,184,176'],
      [0.36, 0.82, '224,121,79'],
    ] as const) {
      const radius = 0.34 * this.height * scale;
      const g = c.createRadialGradient(x * bw, y * this.height * scale, 0, x * bw, y * this.height * scale, radius);
      g.addColorStop(0, `rgba(${tint},${0.085 * MILKY_GLOW})`);
      g.addColorStop(1, `rgba(${tint},0)`);
      c.fillStyle = g;
      c.fillRect(x * bw - radius, y * this.height * scale - radius, radius * 2, radius * 2);
    }

    // Dark dust lanes that cut across the band; the particles below thin out in the same places.
    const lanes = Array.from({ length: 46 }, () => {
      const p = line(rand(0.05, 0.95));
      const rx = rand(0.06, 0.2) * bw * 0.3;
      return {
        x: p.x + gauss() * spread * 0.6,
        y: p.y + gauss() * spread * 0.7,
        rx,
        ry: rx * rand(0.12, 0.3),
        rot: -0.62 + rand(-0.25, 0.25),
        a: rand(0.06, 0.14),
      };
    });
    c.globalCompositeOperation = 'destination-out';
    for (const lane of lanes) {
      c.save();
      c.translate(lane.x, lane.y);
      c.rotate(lane.rot);
      c.scale(1, lane.ry / lane.rx);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, lane.rx);
      g.addColorStop(0, `rgba(0,0,0,${lane.a})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.fillRect(-lane.rx, -lane.rx, lane.rx * 2, lane.rx * 2);
      c.restore();
    }

    // The band itself: thousands of tiny grains, densest and brightest along its core, on a sharp bitmap.
    const k = MILKY_SHARP / scale;
    const grain = document.createElement('canvas');
    grain.width = Math.ceil(this.width * MILKY_SHARP);
    grain.height = Math.ceil(this.height * (1.5 + MILKY_PAD) * MILKY_SHARP);
    const g2 = grain.getContext('2d')!;
    const gpad = this.height * MILKY_PAD * MILKY_SHARP;
    const count = Math.round(((this.width * this.height) / 1296000) * MILKY_GRAINS);
    const motes: Mote[] = [];
    for (let i = 0; i < count; i++) {
      const t = rand(-0.05, 1.05);
      const p = line(t);
      // Most grains hug the centre line; a third form the wider, sparser halo.
      const off = gauss() * spread * (Math.random() < 0.3 ? 2.2 : 0.9);
      const x = p.x + off * 0.5;
      const y = p.y + off;

      let keep = 1;
      for (const l of lanes) {
        const dx = x - l.x;
        const dy = y - l.y;
        const u = dx * Math.cos(l.rot) + dy * Math.sin(l.rot);
        const v = -dx * Math.sin(l.rot) + dy * Math.cos(l.rot);
        keep *= 1 - Math.max(0, 1 - Math.hypot(u / l.rx, v / l.ry)) * Math.min(1, l.a * 6);
      }
      if (Math.random() > keep) continue;

      const core = 1 - Math.min(1, Math.abs(t - 0.55) / 0.5);
      const near = 1 - Math.min(1, Math.abs(off) / (spread * 2.5));
      const warm = Math.min(1, Math.max(0, core * 1.15 + rand(-0.3, 0.3)));
      const tint =
        Math.random() < 0.15
          ? '255,255,255'
          : `${Math.round(111 + (224 - 111) * warm)},${Math.round(184 + (121 - 184) * warm)},${Math.round(176 + (79 - 176) * warm)}`;
      const alpha = Math.min(1, rand(0.18, 0.75) * (0.3 + 0.7 * near) * (0.55 + 0.45 * core));
      const size = Math.random() < 0.12 ? 1.5 : 1;

      if (Math.random() < 0.06) {
        motes.push({
          fx: x / bw,
          cy: y / scale + this.height * MILKY_PAD,
          color: `rgb(${tint})`,
          alpha: Math.min(1, alpha * 1.7),
          phase: rand(0, 6.28),
          speed: rand(0.0008, 0.004),
          size,
        });
        continue;
      }
      g2.fillStyle = `rgba(${tint},${alpha})`;
      g2.fillRect(x * k, y * k + gpad, size, size);
    }

    return { bitmap, grain, height: bh / scale, motes };
  }

  private draw(t: number): void {
    const { ctx, width, height } = this;
    const scroll = window.scrollY;
    ctx.clearRect(0, 0, width, height);

    ctx.globalAlpha = 1;
    if (this.milky) {
      const top = height * (MILKY_DROP - MILKY_PAD) - scroll * MILKY_FOLLOW;
      // Very slow sway and breathing; the sharp star dust drifts a bit further than the glow, which adds depth.
      const sway = this.reduceMotion ? 0 : Math.sin(t / 9000);
      const breath = this.reduceMotion ? 1 : 0.88 + 0.12 * Math.sin(t / 4500);
      ctx.globalAlpha = breath;
      ctx.drawImage(this.milky.bitmap, sway * 14 - 20, top, width + 40, this.milky.height);
      ctx.globalAlpha = 1;
      ctx.drawImage(this.milky.grain, sway * 22 - 30, top, width + 60, this.milky.height);
      const left = sway * 22 - 30;
      for (const m of this.milky.motes) {
        const twinkle = this.reduceMotion ? 1 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * m.speed + m.phase));
        ctx.globalAlpha = m.alpha * twinkle;
        ctx.fillStyle = m.color;
        ctx.fillRect(left + m.fx * (width + 60), top + m.cy, m.size, m.size);
      }
      ctx.globalAlpha = 1;
    }

    for (const layer of this.layers) {
      const offset = scroll * layer.f;
      for (const s of layer.stars) {
        const y = (((s.y - offset) % height) + height) % height;
        const twinkle = this.reduceMotion ? 1 : 1 - s.amp * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        if (s.r < 0.8) {
          ctx.fillRect(s.x - s.r, y - s.r, s.r * 2, s.r * 2);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, y, s.r, 0, 6.283);
          ctx.fill();
        }
        if (s.glint) {
          const len = s.r * 6;
          ctx.globalAlpha = s.alpha * twinkle * 0.45;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - len, y);
          ctx.lineTo(s.x + len, y);
          ctx.moveTo(s.x, y - len);
          ctx.lineTo(s.x, y + len);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    if (!this.reduceMotion) this.drawShooting(t);
  }

  private drawShooting(t: number): void {
    const { ctx } = this;
    if (!this.shooting && t > this.nextShooting) {
      this.shooting = {
        x: rand(0.35, 1) * this.width,
        y: rand(0, 0.35) * this.height,
        vx: -rand(16, 22),
        vy: rand(6, 10),
        life: 0,
      };
      this.nextShooting = t + rand(8000, 14000);
    }
    const s = this.shooting;
    if (!s) return;
    const tailX = s.x - s.vx * 5;
    const tailY = s.y - s.vy * 5;
    const fade = Math.sin((Math.min(s.life, 24) / 24) * Math.PI);
    const g = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
    g.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
    s.x += s.vx;
    s.y += s.vy;
    if (++s.life > 24) this.shooting = null;
  }
}
