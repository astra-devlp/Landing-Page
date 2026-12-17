import {
  afterNextRender,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { ThemeService } from '../../theme/theme.service';

/** About 30 frames per second: plenty for slow drifting dots, and half the work of 60. */
const FRAME_MS = 32;
/** Wait for the window to stop resizing before rebuilding the scene. */
const RESIZE_DELAY_MS = 200;
/** Sharper than 1.5x costs a lot of fill rate and nobody can tell the difference. */
const MAX_DPR = 1.5;

export function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * What the dark-theme canvas backgrounds (sky and solar system) share: a `#canvas` sized for the screen
 * density, an animation loop capped at FRAME_MS that only runs on the dark theme while the tab is visible,
 * a single still frame for people who prefer reduced motion, a debounced rebuild on resize and a clean stop.
 * Subclasses lay out their scene in `layout()` and paint one frame in `draw(t)`.
 */
@Directive()
export abstract class CanvasScene {
  protected readonly theme = inject(ThemeService);
  protected readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  protected ctx!: CanvasRenderingContext2D;
  protected width = 0;
  protected height = 0;
  protected readonly reduceMotion = prefersReducedMotion();
  private frame = 0;
  private last = 0;
  private active = false;
  private ready = false;
  private resizeTimer = 0;

  constructor() {
    afterNextRender(() => this.start());

    // These scenes only make sense on the dark theme; pause them on the light one.
    effect(() => {
      this.theme.theme();
      if (this.ready) this.sync();
    });
  }

  /** Builds the scene for the current canvas size: called once at start and after every resize. */
  protected abstract layout(): void;

  /** Paints one frame; `t` is the requestAnimationFrame time in ms. */
  protected abstract draw(t: number): void;

  /** Extra listeners a scene needs; returns what undoes them. */
  protected listen(_canvas: HTMLCanvasElement): () => void {
    return () => undefined;
  }

  /** Extra condition, besides dark theme and visible tab, for the scene to be drawn. */
  protected canShow(): boolean {
    return true;
  }

  /** Called each time the animation loop starts. */
  protected onStart(): void {}

  /** Starts, stops or redraws the scene to match the theme, the tab visibility and `canShow()`. */
  protected sync(): void {
    const show = this.theme.theme() === 'dark' && this.canShow() && !document.hidden;
    if (!show) return this.stop();
    if (this.reduceMotion) return this.requestStill();
    if (!this.active) {
      this.active = true;
      this.onStart();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  /** Draws a single frame, used instead of the loop when motion is reduced. */
  protected requestStill(): void {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame((t) => this.draw(t));
  }

  private start(): void {
    const canvas = this.canvas().nativeElement;
    this.ready = true;
    this.ctx = canvas.getContext('2d')!;
    this.build();

    const onResize = () => {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = window.setTimeout(() => {
        this.build();
        this.sync();
      }, RESIZE_DELAY_MS);
    };
    const onVisibility = () => this.sync();
    const unlisten = this.listen(canvas);

    addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    this.destroyRef.onDestroy(() => {
      this.stop();
      unlisten();
      clearTimeout(this.resizeTimer);
      removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    });

    this.sync();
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
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const rect = canvas.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    canvas.width = Math.round(this.width * dpr);
    canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.layout();
  }
}
