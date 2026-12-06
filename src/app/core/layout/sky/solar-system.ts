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
  { kind: 'mercury', orbit: 0.17, size: 3.8, period: 24, phase: 0.6 },
  { kind: 'venus', orbit: 0.27, size: 4.6, period: 38, phase: 2.9 },
  { kind: 'earth', orbit: 0.38, size: 4.8, period: 54, phase: 4.7 },
  { kind: 'mars', orbit: 0.49, size: 4.2, period: 74, phase: 1.4 },
  { kind: 'jupiter', orbit: 0.67, size: 9.5, period: 120, phase: 3.6 },
  { kind: 'saturn', orbit: 0.81, size: 8, period: 170, phase: 5.5, ring: true },
  { kind: 'uranus', orbit: 0.92, size: 5.2, period: 220, phase: 0.2 },
  { kind: 'neptune', orbit: 1, size: 5, period: 280, phase: 2.2 },
];

type Rgb = readonly [number, number, number];

/** Sun radius in px at a 1000px wide system. */
const SUN_SIZE = 15;
/** Distance in px between neighbouring dots on a planet and on the sun, and the radius of a lit planet dot. */
const SPACING = 2.1;
const SUN_SPACING = 2.2;
const DOT = 0.9;
/** Radians per second a planet turns on its axis. */
const SPIN = 0.22;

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

/** A body as unit-sphere dot positions, each carrying its own surface colour. */
interface Cloud {
  n: number;
  x: Float32Array;
  y: Float32Array;
  z: Float32Array;
  seed: Float32Array;
  css: string[];
}

const dotCount = (radius: number, spacing: number) =>
  Math.max(45, Math.round((4 * Math.PI * radius * radius) / (spacing * spacing)));

/** Scatters dots evenly over a sphere (Fibonacci lattice) and colours each one from the surface function. */
function cloud(n: number, surface: (x: number, y: number, z: number) => Rgb): Cloud {
  const c: Cloud = {
    n,
    x: new Float32Array(n),
    y: new Float32Array(n),
    z: new Float32Array(n),
    seed: new Float32Array(n),
    css: [],
  };
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const ring = Math.sqrt(1 - y * y);
    const x = Math.cos(i * golden) * ring;
    const z = Math.sin(i * golden) * ring;
    const [r, g, b] = surface(x, y, z);
    c.x[i] = x;
    c.y[i] = y;
    c.z[i] = z;
    c.seed[i] = hash(i, n, 3, 99);
    c.css.push(`rgb(${Math.min(255, Math.round(r * 1.1))},${Math.min(255, Math.round(g * 1.1))},${Math.min(255, Math.round(b * 1.1))})`);
  }
  return c;
}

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
  const t = smooth(0.25, 0.75, flow) * 0.62 + veins * 0.26 + patches * 0.32 + 0.12;
  const c = sunRamp(t);
  // Towards the edge the disc glows red-orange instead of going dark.
  return mix(c, [238, 140, 18], smooth(0.5, 1, 1 - z) * 0.5);
}

/** Orbits are drawn as a flattened, slightly tilted ellipse so the system reads as seen from an angle. */
const SQUASH = 0.36;
const TILT = -0.2;
const COS_TILT = Math.cos(TILT);
const SIN_TILT = Math.sin(TILT);
const FRAME_MS = 32;
/** How much of its orbit each planet leaves behind (radians) and the px between the dots that draw it. */
const TRAIL_SPAN = 2.6;
const TRAIL_GAP = 1.8;
/** Random numbers (position along the trail, sideways offset, size and brightness) shared by all trail grains. */
const TRAIL_POOL = 1100;
const TRAIL_SEEDS = Float32Array.from({ length: TRAIL_POOL * 3 }, Math.random);
const TRAIL_COLORS: Record<Kind, string> = {
  mercury: '#d2c8bc',
  venus: '#f2dca8',
  earth: '#8fc4ff',
  mars: '#f29a70',
  jupiter: '#f0d0a2',
  saturn: '#f4e2aa',
  uranus: '#a8f0f2',
  neptune: '#82a8ff',
};

/** Saturn's ring: radius as a multiple of the planet's, and dot opacity, with a gap between the third and fourth. */
const RING_BANDS: readonly (readonly [number, number])[] = [
  [1.5, 0.4],
  [1.65, 0.55],
  [1.8, 0.5],
  [2.1, 0.5],
  [2.25, 0.4],
  [2.4, 0.3],
];

interface Spark {
  angle: number;
  speed: number;
  phase: number;
  size: number;
  /** How far from the sun's edge the grain gets, in sun radii. */
  reach: number;
}

/** Embers: a halo of tiny grains that rise a little from the sun's edge, glow and die out, standing in for the corona. */
const SPARKS: readonly Spark[] = Array.from({ length: 1100 }, () => ({
  angle: Math.random() * 6.283,
  speed: 0.04 + Math.random() * 0.1,
  phase: Math.random(),
  size: 0.28 + Math.random() * 0.4,
  // Most embers stay close to the sun; a few drift much further out.
  reach: 0.25 + Math.pow(Math.random(), 2.2) * 1.9,
}));

/** Colour of an ember by age: white-hot at the surface, cooling to red. */
const WIND_HOT = '#fff0b0';
const WIND_WARM = '#ffb04a';
const WIND_COOL = '#ff5a28';

interface Rock {
  angle: number;
  orbit: number;
  size: number;
  alpha: number;
  /** Radians per second around the sun. */
  speed: number;
  color: string;
}

/** Asteroid belt between Mars and Jupiter. */
const BELT: readonly Rock[] = Array.from({ length: 650 }, () => ({
  angle: Math.random() * 6.283,
  orbit: 0.555 + Math.random() * 0.06 + (Math.random() - 0.5) * 0.02,
  size: 0.5 + Math.random() * 1.1,
  alpha: 0.35 + Math.random() * 0.5,
  speed: 0.012,
  color: '#b9ad9c',
}));

/** Fine dust filling the whole system, each grain drifting at roughly the pace of the orbit it sits on. */
const DUST: readonly Rock[] = Array.from({ length: 700 }, () => {
  const orbit = 0.12 + Math.random() * 0.98;
  return {
    angle: Math.random() * 6.283,
    orbit,
    size: 0.3 + Math.random() * 0.55,
    alpha: 0.18 + Math.random() * 0.4,
    speed: 0.0224 / Math.pow(orbit, 1.5),
    color: Math.random() < 0.25 ? '#e8b98a' : '#a9bfd8',
  };
});

const ROCKS: readonly Rock[] = [...BELT, ...DUST];

/** Solar system for the hero: dotted orbits, eight planets made of dots turning around a sun of dots. */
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
  private clouds = new Map<Kind | 'sun', Cloud>();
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
    this.buildClouds();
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

  /** Surfaces never change, so every body is scattered into coloured dots once and only rotated and lit when drawn. */
  private buildClouds(): void {
    const { scale } = this.geometry();
    this.clouds.clear();
    this.clouds.set('sun', cloud(dotCount(SUN_SIZE * scale, SUN_SPACING), sunSurface));
    for (const p of PLANETS) {
      this.clouds.set(p.kind, cloud(dotCount(p.size * scale, SPACING), SURFACES[p.kind]));
    }
  }

  private dot(x: number, y: number, r: number, alpha: number): void {
    const { ctx } = this;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.283);
    ctx.fill();
  }

  /** Screen position of a point on an orbit: flattened by SQUASH and rotated by TILT around the sun. */
  private at(cx: number, cy: number, angle: number, radius: number): { x: number; y: number; behind: boolean } {
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * SQUASH;
    return {
      x: cx + x * COS_TILT - y * SIN_TILT,
      y: cy + x * SIN_TILT + y * COS_TILT,
      behind: y < 0,
    };
  }

  private draw(t: number): void {
    const { ctx, width, height } = this;
    ctx.clearRect(0, 0, width, height);

    const { cx, cy, reach, scale } = this.geometry();
    const seconds = this.reduceMotion ? 0 : t / 1000;

    // Each orbit is only visible as a stream of dust behind its planet: grains are born at the planet,
    // drift back along the orbit while spreading sideways, twinkle and fade out.
    PLANETS.forEach((p, pi) => {
      const head = p.phase + (seconds / p.period) * 6.283;
      const radius = p.orbit * reach;
      const count = Math.min(TRAIL_POOL, Math.round((radius * TRAIL_SPAN) / TRAIL_GAP));
      ctx.fillStyle = TRAIL_COLORS[p.kind];
      for (let k = 0; k < count; k++) {
        const i = ((k + pi * 131) % TRAIL_POOL) * 3;
        const u = Math.pow((TRAIL_SEEDS[i] + seconds * 0.02 * (0.6 + TRAIL_SEEDS[i + 2])) % 1, 1.35);
        const w = TRAIL_SEEDS[i + 2];
        const fade = Math.pow(1 - u, 1.1);
        const side = (TRAIL_SEEDS[i + 1] - 0.5) * (1 + 9 * u) * scale;
        const pos = this.at(cx, cy, head - u * TRAIL_SPAN, radius + side);
        const twinkle = 0.65 + 0.35 * Math.sin(seconds * 3 + w * 40);
        this.dot(pos.x, pos.y, (0.35 + 0.6 * w) * (0.55 + 0.6 * fade), Math.min(1, fade * (0.55 + 0.8 * w) * twinkle));
      }
    });

    const items: { behind: boolean; draw: () => void }[] = [];

    for (const rock of ROCKS) {
      const a = rock.angle + seconds * rock.speed;
      const pos = this.at(cx, cy, a, rock.orbit * reach);
      items.push({
        behind: pos.behind,
        draw: () => {
          ctx.fillStyle = rock.color;
          this.dot(pos.x, pos.y, rock.size * 0.62, rock.alpha);
        },
      });
    }

    PLANETS.forEach((p, index) => {
      const a = p.phase + (seconds / p.period) * 6.283;
      const pos = this.at(cx, cy, a, p.orbit * reach);
      items.push({
        behind: pos.behind,
        draw: () => {
          this.planet(p, pos.x, pos.y, scale, cx, cy, seconds);
          // The third planet carries a moon.
          if (index === 2) {
            const moon = a * 9 + 1;
            const mr = p.size * scale * 2.6;
            ctx.fillStyle = '#c4c4c4';
            this.dot(pos.x + Math.cos(moon) * mr, pos.y + Math.sin(moon) * mr * 0.6, Math.max(1, scale * 0.9), 1);
          }
        },
      });
    });

    items.filter((i) => i.behind).forEach((i) => i.draw());
    this.sun(cx, cy, scale, seconds);
    items.filter((i) => !i.behind).forEach((i) => i.draw());
    ctx.globalAlpha = 1;
  }

  /** Dense, additive dots that shimmer, with sparks drifting off the surface as the corona. */
  private sun(x: number, y: number, scale: number, seconds: number): void {
    const { ctx } = this;
    const r = SUN_SIZE * scale;
    const c = this.clouds.get('sun')!;
    const spin = seconds * 0.08;
    const cs = Math.cos(spin);
    const sn = Math.sin(spin);

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < c.n; i++) {
      const wz = -c.x[i] * sn + c.z[i] * cs;
      if (wz < 0) continue;
      const wx = c.x[i] * cs + c.z[i] * sn;
      const flicker = 0.7 + 0.3 * Math.sin(seconds * 2.2 + c.seed[i] * 6.283);
      ctx.fillStyle = c.css[i];
      this.dot(x + wx * r, y - c.y[i] * r, 0.9 + 0.4 * wz, (0.45 + 0.45 * Math.sqrt(wz)) * flicker);
    }

    // Each ember fades in at the sun's edge, wanders slowly outwards with a little sway, and fades out.
    for (const s of SPARKS) {
      const life = (seconds * s.speed + s.phase) % 1;
      const angle = s.angle + seconds * 0.015 + Math.sin(seconds * 0.7 + s.phase * 40) * 0.06;
      const dist = r * (1.04 + life * s.reach);
      const glow = Math.sin(life * Math.PI);
      const twinkle = 0.7 + 0.3 * Math.sin(seconds * 4 + s.phase * 90);
      ctx.fillStyle = life < 0.3 ? WIND_HOT : life < 0.6 ? WIND_WARM : WIND_COOL;
      this.dot(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, s.size * Math.sqrt(scale), glow * twinkle * 0.9);
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /** A sphere of dots: bright and full on the side facing the sun, sparse and faint on the far side. */
  private planet(p: Planet, x: number, y: number, scale: number, sunX: number, sunY: number, seconds: number): void {
    const { ctx } = this;
    const r = p.size * scale;
    const c = this.clouds.get(p.kind)!;

    // Light direction in sphere space (y up, z towards the viewer), leaning a little towards the viewer.
    const dx = sunX - x;
    const dy = sunY - y;
    const d = Math.hypot(dx, dy) || 1;
    const ln = Math.hypot(d, 0.45 * d);
    const lx = dx / ln;
    const ly = -dy / ln;
    const lz = (0.45 * d) / ln;

    if (p.ring) this.ring(x, y, r, false, seconds);

    const spin = p.phase + seconds * SPIN;
    const cs = Math.cos(spin);
    const sn = Math.sin(spin);
    for (let i = 0; i < c.n; i++) {
      const wz = -c.x[i] * sn + c.z[i] * cs;
      if (wz < -0.05) continue;
      const wx = c.x[i] * cs + c.z[i] * sn;
      const lit = smooth(-0.3, 0.75, wx * lx + c.y[i] * ly + wz * lz);
      ctx.fillStyle = c.css[i];
      this.dot(x + wx * r, y - c.y[i] * r, DOT * (0.5 + 0.6 * lit), (0.1 + 0.9 * lit) * Math.min(1, (wz + 0.05) * 5));
    }

    if (p.ring) this.ring(x, y, r, true, seconds);
  }

  /** Saturn's ring as dotted bands, drawn in two halves so the planet passes in front of the far side. */
  private ring(x: number, y: number, r: number, front: boolean, seconds: number): void {
    const { ctx } = this;
    ctx.fillStyle = '#d6c496';
    for (const [radius, alpha] of RING_BANDS) {
      const rr = r * radius;
      const count = Math.round((6.283 * rr) / 1.9);
      const drift = seconds * 0.05 * (2.6 - radius);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * 6.283 + drift;
        const s = Math.sin(a);
        if (s >= 0 !== front) continue;
        const ex = Math.cos(a) * rr;
        const ey = s * rr * 0.32;
        this.dot(x + ex * COS_TILT - ey * SIN_TILT, y + ex * SIN_TILT + ey * COS_TILT, 0.8, alpha);
      }
    }
  }
}
