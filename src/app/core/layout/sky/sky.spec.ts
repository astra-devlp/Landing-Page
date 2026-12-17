import { TestBed } from '@angular/core/testing';
import { ThemeService } from '../../theme/theme.service';
import { Sky } from './sky';
import { fakeContext, FakeFrames, fingerprint, seededRandom } from './testing/fake-canvas';

/**
 * Pins what the night sky draws and when it animates, so its animation loop can be shared with the
 * solar system without changing a pixel. Fingerprints were taken from the code before that refactor.
 */
describe('Sky', () => {
  let log: unknown[][];
  let frames: FakeFrames;

  function setup({ reduce = false } = {}) {
    log = [];
    frames = new FakeFrames();
    let canvases = 0;
    localStorage.setItem('astra-theme', 'dark');
    vi.spyOn(Math, 'random').mockImplementation(seededRandom(42));
    vi.spyOn(performance, 'now').mockReturnValue(0);
    vi.stubGlobal('devicePixelRatio', 2);
    vi.stubGlobal('requestAnimationFrame', frames.request);
    vi.stubGlobal('cancelAnimationFrame', frames.cancel);
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: reduce && query === '(prefers-reduced-motion: reduce)',
    }));
    vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 800,
      height: 600,
    } as DOMRect);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function (
      this: HTMLCanvasElement,
    ) {
      return fakeContext(`c${canvases++}`, log) as never;
    } as never);

    const fixture = TestBed.createComponent(Sky);
    fixture.detectChanges();
    const canvas = fixture.nativeElement.querySelector('canvas') as HTMLCanvasElement;
    return { fixture, canvas };
  }

  const builds = () =>
    log.filter(([name, call]) => name === 'c0' && call === 'setTransform').length;
  const mainDraws = () =>
    log.filter(([name, call]) => name === 'c0' && call === 'clearRect').length;

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('sizes the canvas for the screen density, capped at 1.5x', () => {
    const { canvas } = setup();

    expect(canvas.width).toBe(1200);
    expect(canvas.height).toBe(900);
    expect(log[0]).toEqual(['c0', 'setTransform', 1.5, 0, 0, 1.5, 0, 0]);
  });

  it('paints the Milky Way bitmaps once, always the same for the same random numbers', () => {
    setup();

    expect(fingerprint(log)).toBe('9548:20a8a390');
  });

  it('animates at most one frame every 32 ms and draws exactly what it drew before', () => {
    setup();
    const built = log.length;

    frames.run(100);
    frames.run(110); // too soon: no new frame drawn
    frames.run(5000); // after 4 s the first shooting star appears
    frames.run(5032);

    expect(mainDraws()).toBe(3);
    expect(frames.pending.size).toBe(1);
    expect(fingerprint(log.slice(built))).toBe('4290:f572762b');
  });

  it('with reduced motion draws one still frame, no loop, and redraws on scroll', () => {
    setup({ reduce: true });
    const built = log.length;

    frames.run(100);
    expect(mainDraws()).toBe(1);
    expect(frames.pending.size).toBe(0);
    expect(fingerprint(log.slice(built))).toBe('1424:977824e9');

    dispatchEvent(new Event('scroll'));
    frames.run(200);
    expect(mainDraws()).toBe(2);
  });

  it('stops on the light theme and starts again on the dark one', () => {
    const { fixture } = setup();
    const theme = TestBed.inject(ThemeService);

    theme.set('light');
    fixture.detectChanges();
    expect(frames.pending.size).toBe(0);
    frames.run(100);
    expect(mainDraws()).toBe(0);

    theme.set('dark');
    fixture.detectChanges();
    frames.run(200);
    expect(mainDraws()).toBe(1);
  });

  it('stops while the tab is hidden', () => {
    setup();
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);

    document.dispatchEvent(new Event('visibilitychange'));

    expect(frames.pending.size).toBe(0);
  });

  it('rebuilds 200 ms after the last resize', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    setup();

    dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(150);
    dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(199);
    expect(builds()).toBe(1);
    vi.advanceTimersByTime(1);
    expect(builds()).toBe(2);
  });

  it('cleans up on destroy: no frame, no resize or scroll handling', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { fixture } = setup({ reduce: true });

    dispatchEvent(new Event('resize'));
    fixture.destroy();
    vi.advanceTimersByTime(500);
    dispatchEvent(new Event('scroll'));
    dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(500);

    expect(frames.pending.size).toBe(0);
    expect(builds()).toBe(1);
  });
});
