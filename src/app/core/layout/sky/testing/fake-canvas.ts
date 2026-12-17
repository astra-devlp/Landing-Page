/**
 * Test doubles for the canvas scenes (sky and solar system). jsdom has no canvas, so these record every
 * call and property write on the 2D context, which lets a test pin exactly what a frame draws.
 * Only used by specs; nothing in the app imports this file.
 */

/** Deterministic Math.random replacement (mulberry32). */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Short, stable fingerprint of a long log (FNV-1a over its JSON). */
export function fingerprint(log: readonly unknown[]): string {
  const text = JSON.stringify(log);
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `${log.length}:${(h >>> 0).toString(16)}`;
}

const round = (value: unknown): unknown =>
  typeof value === 'number' ? Math.round(value * 1e6) / 1e6 : value;

function describe(value: unknown): unknown {
  if (value instanceof HTMLCanvasElement) return `canvas ${value.width}x${value.height}`;
  if (value && typeof value === 'object' && 'gradient' in value)
    return (value as { gradient: string }).gradient;
  return round(value);
}

/** One fake 2D context per canvas; every call and every property write is appended to `log`. */
export function fakeContext(name: string, log: unknown[][]): CanvasRenderingContext2D {
  let gradients = 0;
  const gradient = (kind: string, args: unknown[]) => {
    const id = `${name}:${kind}#${gradients++}`;
    log.push([name, kind, ...args.map(describe)]);
    return {
      gradient: id,
      addColorStop: (offset: number, color: string) => log.push([id, 'stop', round(offset), color]),
    };
  };
  const state: Record<string, unknown> = {};
  return new Proxy(state, {
    get(target, prop: string) {
      if (prop in target) return target[prop];
      if (prop === 'createRadialGradient' || prop === 'createLinearGradient') {
        return (...args: unknown[]) => gradient(prop, args);
      }
      return (...args: unknown[]) => {
        log.push([name, prop, ...args.map(describe)]);
      };
    },
    set(target, prop: string, value: unknown) {
      target[prop] = value;
      log.push([name, `=${prop}`, describe(value)]);
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
}

/** requestAnimationFrame / cancelAnimationFrame that only run when the test says so. */
export class FakeFrames {
  private next = 1;
  readonly pending = new Map<number, FrameRequestCallback>();
  requested = 0;
  cancelled = 0;

  readonly request = (callback: FrameRequestCallback): number => {
    this.requested++;
    const id = this.next++;
    this.pending.set(id, callback);
    return id;
  };

  readonly cancel = (id: number): void => {
    this.cancelled++;
    this.pending.delete(id);
  };

  /** Runs every frame requested so far at time `t`; frames they request wait for the next call. */
  run(t: number): void {
    const due = [...this.pending.values()];
    this.pending.clear();
    due.forEach((callback) => callback(t));
  }
}
