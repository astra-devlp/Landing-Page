import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../../../core/i18n/i18n.service';

/** Clients we already work with: what we built for each and a link to the live site. Add a client and its row appears. */
@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.html',
})
export class Proyectos {
  protected readonly i18n = inject(I18nService);
  protected readonly clients = computed(() =>
    Object.values(this.i18n.copy().projects.items).filter((item) => item.kind === 'client'),
  );
}
