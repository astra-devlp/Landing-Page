import { Component, inject } from '@angular/core';
import { I18nService } from '../../../../core/i18n/i18n.service';

/** Client we already work with: what we built for them and a link to the live site. */
@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.html',
})
export class Proyectos {
  protected readonly i18n = inject(I18nService);
}
