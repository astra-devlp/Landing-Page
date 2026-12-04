import { WhatsappIcon } from '../../../shared/ui/whatsapp-icon/whatsapp-icon';
import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';
import { ChatService } from '../chat-widget/chat.service';
import { ScrollService } from '../scroll.service';

const SHOW_AFTER_PX = 300;

/** Phone-only floating bubbles (WhatsApp and the AI assistant), shown once the visitor scrolls. */
@Component({
  imports: [WhatsappIcon],
  selector: 'app-mobile-cta-bar',
  template: `
    <div
      class="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-space-sm transition duration-300 sm:hidden"
      [class.translate-y-6]="!visible()"
      [class.opacity-0]="!visible()"
      [class.pointer-events-none]="!visible()"
      [attr.aria-hidden]="!visible()"
    >
      <a
        class="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-[#0b0b0d] shadow-lg shadow-black/40"
        [href]="i18n.copy().whatsapp.href"
        target="_blank"
        rel="noopener noreferrer"
        [attr.aria-label]="i18n.copy().mobileBar.quote"
        [attr.tabindex]="visible() ? null : -1"
      >
        <app-whatsapp-icon [size]="28" />
      </a>
      <button
        class="btn-brand inline-flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-black/40"
        type="button"
        (click)="chat.toggle()"
        [attr.aria-label]="i18n.copy().mobileBar.ask"
        [attr.tabindex]="visible() ? null : -1"
      >
        <span class="material-symbols-outlined text-[26px]">{{
          chat.open() ? 'close' : 'smart_toy'
        }}</span>
      </button>
    </div>
  `,
})
export class MobileCtaBar {
  protected readonly i18n = inject(I18nService);
  protected readonly chat = inject(ChatService);
  private readonly scroll = inject(ScrollService);

  protected readonly visible = computed(() => this.scroll.y() > SHOW_AFTER_PX || this.chat.open());
}
