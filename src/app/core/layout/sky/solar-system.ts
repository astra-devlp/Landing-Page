import { afterNextRender, Component, DestroyRef, effect, ElementRef, inject, viewChild } from '@angular/core';
import { ThemeService } from '../../theme/theme.service';

type Kind = 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune';

interface Planet {
  kind: Kind;
  /** Orbit radius as a share of the outermost orbit. */
  orbit: number;
  /** Radius in px at a 1000px wide system. */
  size: number;
  /** Seconds per full turn; inner planets are faster. */
  period: number;
  phase: number;
  ring?: boolean;
}

const PLANETS: readonly Planet[] = [
  { kind: 'mercury', orbit: 0.17, size: 2.4, period: 24, phase: 0.6 },
  { kind: 'venus', orbit: 0.27, size: 3.8, period: 38, phase: 2.9 },
  { kind: 'earth', orbit: 0.38, size: 4, period: 54, phase: 4.7 },
  { kind: 'mars', orbit: 0.49, size: 3.2, period: 74, phase: 1.4 },
  { kind: 'jupiter', orbit: 0.67, size: 9.5, period: 120, phase: 3.6 },
  { kind: 'saturn', orbit: 0.81, size: 8, period: 170, phase: 5.5, ring: true },
  { kind: 'uranus', orbit: 0.92, size: 5.2, period: 220, phase: 0.2 },
  { kind: 'neptune', orbit: 1, size: 5, period: 280, phase: 2.2 },
];

type Rgb = readonly [number, number, number];

/** Sprites are painted at this many times their on-screen size so the surface stays sharp. */
const SPRITE_SCALE = 3;
/** Sun radius in px at a 1000px wide system. */
const SUN_SIZE = 15;

function hash(x: number, y: number, z: number, seed: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ Math.imul(seed, 362437);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth 3D value noise in 0..1. Sampling it on the sphere surface avoids seams and pole pinching. */
function noise(x: number, y: number, z: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const fx = x - xi;
  const fy = y - yi;
  const fz = z - zi;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const w = fz * fz * (3 - 2 * fz);
  const n = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz, seed);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  return lerp(
    lerp(lerp(n(0, 0, 0), n(1, 0, 0), u), lerp(n(0, 1, 0), n(1, 1, 0), u), v),
    lerp(lerp(n(0, 0, 1), n(1, 0, 1), u), lerp(n(0, 1, 1), n(1, 1, 1), u), v),
    w,
  );
}

function fbm(x: number, y: number, z: number, seed: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += noise(x * freq, y * freq, z * freq, seed + i * 17) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb => {
  const k = Math.max(0, Math.min(1, t));
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
};
const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Surface colour at a point of the unit sphere (x right, y up, z towards the viewer). */
const SURFACES: Record<Kind, (x: number, y: number, z: number) => Rgb> = {
  mercury: (x, y, z) => {
    const base = fbm(x * 3, y * 3, z * 3, 1, 5);
    const craters = Math.abs(noise(x * 9, y * 9, z * 9, 7) - 0.5) * 2;
    return mix([112, 106, 100], [176, 168, 158], base * 0.8 + craters * 0.35);
  },
  venus: (x, y, z) => {
    const warp = fbm(x * 2, y * 2, z * 2, 3, 3) * 3;
    const swirl = fbm(x * 2.5 + warp, y * 5 + warp, z * 2.5, 4, 4);
    return mix([208, 178, 118], [240, 220, 168], swirl);
  },
  earth: (x, y, z) => {
    const land = fbm(x * 2.2 + 3, y * 2.2, z * 2.2, 11, 5);
    const lat = Math.abs(y);
    let c: Rgb = mix([14, 52, 120], [30, 90, 160], fbm(x * 5, y * 5, z * 5, 12, 3));
    if (land > 0.52) {
      const dry = smooth(0.2, 0.7, lat) * 0.4 + fbm(x * 6, y * 6, z * 6, 13, 3) * 0.6;
      c = mix([52, 112, 58], [150, 126, 82], dry);
    }
    const ice = smooth(0.8, 0.92, lat + (fbm(x * 6, y * 6, z * 6, 14, 3) - 0.5) * 0.12);
    c = mix(c, [236, 242, 248], ice);
    const cloud = smooth(0.5, 0.72, fbm(x * 3.2 + 9, y * 4.5, z * 3.2, 15, 5));
    return mix(c, [250, 252, 255], cloud * 0.85);
  },
  mars: (x, y, z) => {
    const f = fbm(x * 3, y * 3, z * 3, 21, 5);
    let c = mix([150, 72, 44], [204, 120, 74], f);
    c = mix(c, [86, 44, 34], smooth(0.55, 0.75, fbm(x * 2.2 + 5, y * 2.2, z * 2.2, 22, 4)) * 0.7);
    return mix(c, [240, 236, 230], smooth(0.9, 0.96, Math.abs(y)));
  },
  jupiter: (x, y, z) => {
    const turb = fbm(x * 4, y * 14, z * 4, 31, 4) - 0.5;
    const band = 0.5 + 0.5 * Math.sin(y * 17 + turb * 6);
    let c = mix([150, 98, 62], [238, 222, 192], band);
    c = mix(c, [120, 74, 50], smooth(0.62, 0.9, fbm(x * 5, y * 24, z * 5, 32, 3)) * 0.5);
    // Great Red Spot.
    const lon = Math.atan2(x, z);
    const dl = (lon - 0.55) / 0.3;
    const dv = (y + 0.32) / 0.1;
    const spot = 1 - smooth(0.4, 1, Math.sqrt(dl * dl + dv * dv));
    return mix(c, [186, 72, 44], spot * 0.9);
  },
  saturn: (x, y, z) => {
    const turb = fbm(x * 3, y * 10, z * 3, 41, 3) - 0.5;
    const band = 0.5 + 0.5 * Math.sin(y * 13 + turb * 3);
    return mix([192, 164, 108], [240, 222, 172], band * 0.85 + 0.1);
  },
  uranus: (x, y, z) => {
    const band = fbm(x * 2, y * 9, z * 2, 51, 3);
    return mix([128, 196, 204], [176, 226, 228], band * 0.7 + smooth(0.5, 1, y) * 0.3);
  },
  neptune: (x, y, z) => {
    const turb = fbm(x * 3, y * 8, z * 3, 61, 4) - 0.5;
    let c = mix([22, 54, 168], [58, 108, 218], 0.5 + 0.5 * Math.sin(y * 9 + turb * 4));
    const lon = Math.atan2(x, z);
    const dl = (lon + 0.4) / 0.3;
    const dv = (y - 0.25) / 0.14;
    c = mix(c, [10, 22, 90], (1 - smooth(0.4, 1, Math.sqrt(dl * dl + dv * dv))) * 0.8);
    return mix(c, [206, 224, 255], smooth(0.62, 0.8, fbm(x * 6, y * 20, z * 6, 62, 3)) * 0.35);
  },
};

/** Plasma colours from the cooler red-orange lanes to the white-hot patches. */
const SUN_RAMP: readonly Rgb[] = [
  [176, 34, 8],
  [226, 74, 10],
  [250, 130, 16],
  [255, 188, 36],
  [255, 232, 110],
  [255, 252, 226],
];

function sunRamp(t: number): Rgb {
  const k = Math.max(0, Math.min(0.9999, t)) * (SUN_RAMP.length - 1);
  const i = Math.floor(k);
  return mix(SUN_RAMP[i], SUN_RAMP[i + 1], k - i);
}

/** Sun surface: marbled, boiling plasma with bright hot patches and a glowing red-orange limb. */
function sunSurface(x: number, y: number, z: number): Rgb {
  // Domain warping stretches the noise into the twisting filaments seen on the real photosphere.
  const w = fbm(x * 2.6, y * 2.6, z * 2.6, 81, 3) * 2.4;
  const flow = fbm(x * 4.5 + w, y * 4.5 + w, z * 4.5 + w, 82, 5);
  const veins = 1 - Math.abs(2 * fbm(x * 8 + w, y * 8, z * 8 - w, 83, 4) - 1);
  const patches = smooth(0.5, 0.82, fbm(x * 2 + 4, y * 2, z * 2, 84, 3));
  const t = smooth(0.25, 0.75, flow) * 0.62 + veins * 0.26 + patches * 0.32 - 0.05;
  const c = sunRamp(t);
  // Towards the edge the disc glows red-orange instead of going dark.
  return mix(c, [214, 58, 10], smooth(0.5, 1, 1 - z) * 0.65);
}

/** Orbits are drawn as a flattened, slightly tilted ellipse so the system reads as seen from an angle. */
const SQUASH = 0.36;
const TILT = -0.2;
const FRAME_MS = 32;
/** How much of its orbit each planet leaves behind (radians) and how many segments draw it. */
const TRAIL_SPAN = 2.6;
const TRAIL_STEPS = 90;

interface Rock {
  angle: number;
  orbit: number;
  size: number;
  alpha: number;
}

/** Asteroid belt between Mars and Jupiter. */
const BELT: readonly Rock[] = Array.from({ length: 220 }, () => ({
  angle: Math.random() * 6.283,
  orbit: 0.555 + Math.random() * 0.06 + (Math.random() - 0.5) * 0.02,
  size: 0.5 + Math.random() * 1.1,
  alpha: 0.35 + Math.random() * 0.5,
}));

/** Solar system for the hero: faint orbits, eight planets turning around the sun. */
@Component({
  selector: 'app-solar-system',
  template: `<canvas
    #canvas
    class="pointer-events-none absolute inset-0 z-0 h-full w-full"
    [class.hidden]="theme.theme() === 'light'"
    aria-hidden="true"
  ></canvas>`,
})
export class SolarSystem {
  protected readonly theme = inject(ThemeService);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  private ctx!: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private frame = 0;
  private last = 0;
  private active = false;
  private ready = false;
  private sprites = new Map<Kind | 'sun', HTMLCanvasElement>();
  private visible = true;
  private resizeTimer = 0;
  private readonly reduceMotion =
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvas().nativeElement;
      this.ready = true;
      this.ctx = canvas.getContext('2d')!;
      this.build();

      const onResize = () => {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = window.setTimeout(() => {
          this.build();
          this.sync();
        }, 200);
      };
      const onVisibility = () => this.sync();
      const observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.sync();
      });
      observer.observe(canvas);

      addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);
      this.destroyRef.onDestroy(() => {
        this.stop();
        observer.disconnect();
        clearTimeout(this.resizeTimer);
        removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
      });

      this.sync();
    });

    effect(() => {
      this.theme.theme();
      if (this.ready) this.sync();
    });
  }

  private sync(): void {
    const show = this.theme.theme() === 'dark' && this.visible && !document.hidden;
    if (!show) return this.stop();
    if (this.reduceMotion) {
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame((t) => this.draw(t));
      return;
    }
    if (!this.active) {
      this.active = true;
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private stop(): void {
    this.active = false;
    cancelAnimationFrame(this.frame);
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
    this.buildSprites();
  }

  private geometry(): { cx: number; cy: number; reach: number; scale: number } {
    const { width, height } = this;
    // Wide screens use the right half of the hero; on small ones the system sits behind the headline.
    if (matchMedia('(min-width: 1280px)').matches) {
      const reach = Math.min(width * 0.44, height * 1.25);
      return { cx: width * 0.84, cy: height * 0.19, reach, scale: reach / 440 };
    }
    const reach = Math.min(width * 0.8, 520);
    return { cx: width * 0.8, cy: width < 640 ? 100 : 130, reach, scale: reach / 300 };
  }

  /** Surfaces never change, so each one is painted once into a small bitmap and only lit when drawn. */
  private buildSprites(): void {
    const { scale } = this.geometry();
    this.sprites.clear();
    this.sprites.set('sun', this.sprite(SUN_SIZE * scale, sunSurface, 0.12));
    for (const p of PLANETS) {
      this.sprites.set(p.kind, this.sprite(Math.max(2, p.size * scale), SURFACES[p.kind], 0.35));
    }
  }

  private sprite(radius: number, surface: (x: number, y: number, z: number) => Rgb, limb: number): HTMLCanvasElement {
    const size = Math.max(8, Math.ceil(radius * 2 * SPRITE_SCALE));
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const c = canvas.getContext('2d')!;
    const image = c.createImageData(size, size);
    const R = size / 2;
    for (let j = 0; j < size; j++) {
      for (let i = 0; i < size; i++) {
        const u = (i + 0.5 - R) / R;
        const v = -(j + 0.5 - R) / R;
        const d2 = u * u + v * v;
        if (d2 > 1) continue;
        const z = Math.sqrt(1 - d2);
        const [r, g, b] = surface(u, v, z);
        const k = 1 - limb + limb * Math.pow(z, 0.7);
        const o = (j * size + i) * 4;
        image.data[o] = r * k;
        image.data[o + 1] = g * k;
        image.data[o + 2] = b * k;
        image.data[o + 3] = Math.min(1, (1 - Math.sqrt(d2)) * R) * 255;
      }
    }
    c.putImageData(image, 0, 0);
    return canvas;
  }

  /** Screen position of a point on an orbit: flattened by SQUASH and rotated by TILT around the sun. */
  private at(cx: number, cy: number, angle: number, radius: number): { x: number; y: number; behind: boolean } {
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * SQUASH;
    return {
      x: cx + x * Math.cos(TILT) - y * Math.sin(TILT),
      y: cy + x * Math.sin(TILT) + y * Math.cos(TILT),
      behind: y < 0,
    };
  }

  private draw(t: number): void {
    const { ctx, width, height } = this;
    ctx.clearRect(0, 0, width, height);

    const { cx, cy, reach, scale } = this.geometry();
    const seconds = this.reduceMotion ? 0 : t / 1000;

    // Each orbit is only visible as a wake behind its planet, fading to nothing.
    ctx.lineCap = 'butt';
    for (const p of PLANETS) {
      const head = p.phase + (seconds / p.period) * 6.283;
      let from = this.at(cx, cy, head, p.orbit * reach);
      for (let k = 1; k <= TRAIL_STEPS; k++) {
        const to = this.at(cx, cy, head - (k * TRAIL_SPAN) / TRAIL_STEPS, p.orbit * reach);
        const fade = Math.pow(1 - k / TRAIL_STEPS, 1.6);
        ctx.strokeStyle = `rgba(205,220,235,${0.42 * fade})`;
        ctx.lineWidth = 0.4 + 1.1 * fade;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        from = to;
      }
    }
    ctx.lineCap = 'butt';

    const items: { behind: boolean; draw: () => void }[] = [];

    for (const rock of BELT) {
      const a = rock.angle + seconds * 0.012;
      const pos = this.at(cx, cy, a, rock.orbit * reach);
      items.push({
        behind: pos.behind,
        draw: () => {
          ctx.globalAlpha = rock.alpha * 0.7;
          ctx.fillStyle = '#b9ad9c';
          ctx.fillRect(pos.x, pos.y, rock.size, rock.size);
          ctx.globalAlpha = 1;
        },
      });
    }

    PLANETS.forEach((p, index) => {
      const a = p.phase + (seconds / p.period) * 6.283;
      const pos = this.at(cx, cy, a, p.orbit * reach);
      items.push({
        behind: pos.behind,
        draw: () => {
          this.planet(p, pos.x, pos.y, scale, cx, cy);
          // The third planet carries a moon.
          if (index === 2) {
            const moon = a * 9 + 1;
            const mr = p.size * scale * 2.6;
            ctx.fillStyle = '#b8b8b8';
            ctx.beginPath();
            ctx.arc(pos.x + Math.cos(moon) * mr, pos.y + Math.sin(moon) * mr * 0.6, Math.max(1, scale), 0, 6.283);
            ctx.fill();
          }
        },
      });
    });

    items.filter((i) => i.behind).forEach((i) => i.draw());
    this.sun(cx, cy, scale, seconds);
    items.filter((i) => !i.behind).forEach((i) => i.draw());
  }

  private sun(x: number, y: number, scale: number, seconds: number): void {
    const { ctx } = this;
    const r = SUN_SIZE * scale;

    // Soft corona, kept tight so the sun reads as a disc and not as a glow.
    // The corona breathes slowly.
    const reach = r * (4.5 + 0.35 * Math.sin(seconds * 1.1));
    const corona = ctx.createRadialGradient(x, y, r * 0.9, x, y, reach);
    corona.addColorStop(0, 'rgba(255,150,50,0.4)');
    corona.addColorStop(0.3, 'rgba(255,110,30,0.12)');
    corona.addColorStop(1, 'rgba(255,100,30,0)');
    ctx.fillStyle = corona;
    ctx.fillRect(x - reach, y - reach, reach * 2, reach * 2);

    ctx.drawImage(this.sprites.get('sun')!, x - r, y - r, r * 2, r * 2);
  }

  /** A lit sphere: bright on the side facing the sun, fading to near black on the far side. */
  private planet(p: Planet, x: number, y: number, scale: number, sunX: number, sunY: number): void {
    const { ctx } = this;
    const r = Math.max(2, p.size * scale);
    const dx = sunX - x;
    const dy = sunY - y;
    const d = Math.hypot(dx, dy) || 1;
    const lx = dx / d;
    const ly = dy / d;

    if (p.ring) this.ring(x, y, r, false);

    ctx.drawImage(this.sprites.get(p.kind)!, x - r, y - r, r * 2, r * 2);

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.283);
    ctx.clip();
    const shade = ctx.createRadialGradient(x + lx * r * 0.55, y + ly * r * 0.55, r * 0.15, x + lx * r * 0.25, y + ly * r * 0.25, r * 1.6);
    shade.addColorStop(0, 'rgba(0,0,0,0)');
    shade.addColorStop(0.55, 'rgba(4,8,14,0.45)');
    shade.addColorStop(1, 'rgba(2,4,8,0.92)');
    ctx.fillStyle = shade;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();

    if (p.ring) this.ring(x, y, r, true);
  }

  /** Saturn's ring, drawn in two halves so the planet passes in front of the far side. */
  private ring(x: number, y: number, r: number, front: boolean): void {
    const { ctx } = this;
    const half = front ? [0, Math.PI] : [Math.PI, 6.283];
    for (const [radius, alpha] of [
      [2.35, 0.35],
      [2.05, 0.6],
      [1.75, 0.5],
    ] as const) {
      ctx.strokeStyle = `rgba(214,196,150,${alpha})`;
      ctx.lineWidth = Math.max(1, r * 0.22);
      ctx.beginPath();
      ctx.ellipse(x, y, r * radius, r * radius * 0.32, TILT, half[0], half[1]);
      ctx.stroke();
    }
  }
}
