import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { I18nService } from '../../../../core/i18n/i18n.service';
import { WhatsappIcon } from '../../../../shared/ui/whatsapp-icon/whatsapp-icon';

/** Delay between one step lighting up and the next, in ms. */
const STEP_DELAY_MS = 380;

/**
 * "How we work": the four steps as an editorial list. The title and call to
 * action stay in view while the steps scroll, and the rail fills and the
 * numbers light up in order when the section scrolls in.
 */
@Component({
  selector: 'app-proceso',
  imports: [WhatsappIcon],
  templateUrl: './proceso.html',
})
export class Proceso {
  protected readonly i18n = inject(I18nService);
  protected readonly stepDelay = STEP_DELAY_MS;

  /** True once the section has entered the viewport. */
  protected readonly started = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || typeof IntersectionObserver !== 'function') {
        this.started.set(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            this.started.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.2 },
      );
      observer.observe(this.host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
