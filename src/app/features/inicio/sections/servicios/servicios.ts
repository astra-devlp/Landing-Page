import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../../../core/i18n/i18n.service';
import { SERVICE_PAGE_PATHS } from '../../../../shared/data/service-pages';
import { ServiceGroup } from '../../../../shared/models/site.models';
import { Cotizador } from '../cotizador/cotizador';
import { Reveal } from '../../../../shared/ui/reveal/reveal';

@Component({
  selector: 'app-servicios',
  imports: [RouterLink, Cotizador, Reveal],
  templateUrl: './servicios.html',
})
export class Servicios {
  protected readonly i18n = inject(I18nService);
  protected readonly groups: ServiceGroup[] = ['manage', 'sell', 'automate'];
  protected readonly pagePaths = SERVICE_PAGE_PATHS;

  protected itemsOf(group: ServiceGroup) {
    return this.i18n.copy().services.items.filter((item) => item.group === group);
  }

  /** Position in the full catalogue, so the hero index and this list share numbers. */
  protected numberOf(service: { title: string }): string {
    const n = this.i18n.copy().services.items.findIndex((item) => item.title === service.title) + 1;
    return n < 10 ? `0${n}` : `${n}`;
  }
}
