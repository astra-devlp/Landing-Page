import { TestBed } from '@angular/core/testing';
import { ThemeService } from '../../theme/theme.service';
import { fakeContext, FakeFrames, fingerprint, seededRandom } from './testing/fake-canvas';

/**
 * Pins what the hero's solar system draws and when it animates, so its animation loop can be shared
 * with the sky without changing a pixel. Fingerprints were taken from the code before that refactor.
 */
describe('SolarSystem', () => {
  // The belt, dust, embers and trail grains are random numbers taken when the module loads:
  // load it only after Math.random is seeded so they are always the same.
  let SolarSystem: typeof import('./solar-system').SolarSystem;
  beforeAll(async () => {
    const random = vi.spyOn(Math, 'random').mockImplementation(seededRandom(7));
    ({ SolarSystem } = await import('./solar-system'));
    random.mockRestore();
  });

  let log: unknown[][];
  let frames: FakeFrames;
  let observer: {
    callback: IntersectionObserverCallback;
    observed: Element[];
    disconnected: boolean;
  };

  function setup({ reduce = false, wide = true } = {}) {
    log = [];
    frames = new FakeFrames();
    localStorage.setItem('astra-theme', 'dark');
    vi.stubGlobal('devicePixelRatio', 1);
    vi.stubGlobal('requestAnimationFrame', frames.request);
    vi.stubGlobal('cancelAnimationFrame', frames.cancel);
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches:
        (reduce && query === '(prefers-reduced-motion: reduce)') ||
        (wide && query === '(min-width: 1280px)'),
    }));
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          observer = { callback, observed: [], disconnected: false };
        }
        observe(element: Element) {
          observer.observed.push(element);
        }
        disconnect() {
          observer.disconnected = true;
        }
      },
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
      width: 1000,
      height: 700,
    } as DOMRect);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      () => fakeContext('c0', log) as never,
    );

    const fixture = TestBed.createComponent(SolarSystem);
    fixture.detectChanges();
    const canvas = fixture.nativeElement.querySelector('canvas') as HTMLCanvasElement;
    return { fixture, canvas };
  }

  const builds = () => log.filter(([, call]) => call === 'setTransform').length;
  const draws = () => log.filter(([, call]) => call === 'clearRect').length;
  const intersect = (isIntersecting: boolean) =>
    observer.callback(
      [{ isIntersecting } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('sizes the canvas to its box and watches whether it is on screen', () => {
    const { canvas } = setup();

    expect(canvas.width).toBe(1000);
    expect(canvas.height).toBe(700);
    expect(log[0]).toEqual(['c0', 'setTransform', 1, 0, 0, 1, 0, 0]);
    expect(observer.observed).toEqual([canvas]);
  });

  it('animates at most one frame every 32 ms and draws exactly what it drew before (wide screen)', () => {
    setup();

    frames.run(100);
    frames.run(110);
    frames.run(2500);

    expect(draws()).toBe(2);
    expect(frames.pending.size).toBe(1);
    expect(fingerprint(log)).toBe('60107:bf133213');
  });

  it('draws exactly what it drew before on a small screen', () => {
    setup({ wide: false });

    frames.run(1234);

    expect(fingerprint(log)).toBe('42256:ec4d18c6');
  });

  it('with reduced motion draws one still frame and no loop', () => {
    setup({ reduce: true });

    frames.run(9999);

    expect(draws()).toBe(1);
    expect(frames.pending.size).toBe(0);
    expect(fingerprint(log)).toBe('30054:554e2405');
  });

  it('stops when scrolled out of view and starts again when back', () => {
    setup();

    intersect(false);
    expect(frames.pending.size).toBe(0);

    intersect(true);
    frames.run(100);
    expect(draws()).toBe(1);
  });

  it('stops on the light theme and while the tab is hidden', () => {
    const { fixture } = setup();

    TestBed.inject(ThemeService).set('light');
    fixture.detectChanges();
    expect(frames.pending.size).toBe(0);

    TestBed.inject(ThemeService).set('dark');
    fixture.detectChanges();
    expect(frames.pending.size).toBe(1);

    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(frames.pending.size).toBe(0);
  });

  it('rebuilds 200 ms after the last resize', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    setup();

    dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(199);
    expect(builds()).toBe(1);
    vi.advanceTimersByTime(1);
    expect(builds()).toBe(2);
  });

  it('cleans up on destroy: no frame, no observer, no resize handling', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { fixture } = setup();

    dispatchEvent(new Event('resize'));
    fixture.destroy();
    vi.advanceTimersByTime(500);
    dispatchEvent(new Event('resize'));
    vi.advanceTimersByTime(500);

    expect(frames.pending.size).toBe(0);
    expect(observer.disconnected).toBe(true);
    expect(builds()).toBe(1);
  });
});
