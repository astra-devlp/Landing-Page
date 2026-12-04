import { Reveal } from '../../../../shared/ui/reveal/reveal';
import { Calculadora } from '../calculadora/calculadora';
import { WhatsappIcon } from '../../../../shared/ui/whatsapp-icon/whatsapp-icon';
import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../../../core/i18n/i18n.service';
import { ChatService } from '../../../../core/layout/chat-widget/chat.service';

const ROTATE_MS = 7000;

@Component({
  selector: 'app-ia',
  imports: [WhatsappIcon, Calculadora, Reveal],
  templateUrl: './ia.html',
})
export class Ia {
  protected readonly i18n = inject(I18nService);
  protected readonly chat = inject(ChatService);

  protected readonly rotateMs = ROTATE_MS;
  protected readonly active = signal(0);
  /** True while the demos cycle on their own; the progress bar only shows then. */
  protected readonly auto = signal(false);
  protected readonly demo = computed(() => this.i18n.copy().ia.demos[this.active()]);

  constructor() {
    // The progress bar drives the rotation, so without animation the demos stay put.
    afterNextRender(() => {
      this.auto.set(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    });
  }

  protected advance(): void {
    this.active.update((index) => (index + 1) % this.i18n.copy().ia.demos.length);
  }

  protected select(index: number): void {
    this.auto.set(false);
    this.active.set(index);
  }

  protected delay(index: number): string {
    return `${index * 0.45}s`;
  }
}
