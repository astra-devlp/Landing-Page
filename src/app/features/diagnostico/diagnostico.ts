import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { DATA_CONTROLLER, LEGAL_PATHS } from '../../shared/data/legal';
import { WhatsappIcon } from '../../shared/ui/whatsapp-icon/whatsapp-icon';
import { whatsappUrl } from '../../shared/utils/whatsapp';
import { DiagnosticoApi } from './diagnostico-api.service';
import { Diagnostico as Leido, Ficha } from './diagnostico.models';

type Baja = 'cerrada' | 'abierta' | 'enviando' | 'enviada' | 'fallida';

/** What to say when there is no sheet to show. */
const AVISOS: Record<
  Exclude<Leido['estado'], 'vigente'>,
  { icono: string; titulo: string; texto: string }
> = {
  no_existe: {
    icono: 'search_off',
    titulo: 'No encontramos este diagnóstico',
    texto:
      'Revise que el enlace esté completo. Si lo recibió de nosotros, escríbanos y se lo enviamos de nuevo.',
  },
  vencida: {
    icono: 'event_busy',
    titulo: 'Este diagnóstico ya venció',
    texto: 'Lo guardamos solo por un tiempo. Escríbanos y le preparamos uno al día, sin costo.',
  },
  error: {
    icono: 'cloud_off',
    titulo: 'No pudimos cargar su diagnóstico',
    texto:
      'Puede ser la conexión. Intente de nuevo en un momento, o escríbanos y se lo contamos por WhatsApp.',
  },
};

/** How we work, in three steps (the same promise the emails make). */
const PASOS = [
  { titulo: 'Demo de 15 minutos', texto: 'Le mostramos cómo funcionaría en su negocio.' },
  { titulo: 'Lo montamos', texto: 'Lo ajustamos a cómo trabaja usted.' },
  { titulo: 'Le enseñamos', texto: 'Queda andando y sabe usarlo.' },
];

const FECHA = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Bogota',
});

/**
 * astradevlp.com/d/<code>: the personal diagnosis of one business, linked from the email and the WhatsApp
 * message of bot_tiendas. What we saw, what it costs, how we solve it, and a WhatsApp call to book the demo.
 * Spanish only, like the legal pages: the sheet comes in Spanish from the bot. Never indexed.
 */
@Component({
  selector: 'app-diagnostico',
  imports: [NgTemplateOutlet, RouterLink, WhatsappIcon],
  templateUrl: './diagnostico.html',
})
export class Diagnostico {
  protected readonly i18n = inject(I18nService);
  private readonly api = inject(DiagnosticoApi);
  protected readonly codigo = inject(ActivatedRoute).snapshot.paramMap.get('codigo') ?? '';
  protected readonly policyPath = `/${LEGAL_PATHS.policy}`;
  protected readonly controller = DATA_CONTROLLER;

  /** null while it loads. */
  protected readonly leido = signal<Leido | null>(null);
  protected readonly baja = signal<Baja>('cerrada');
  protected readonly pasos = PASOS;

  protected readonly vigente = computed(() => {
    const leido = this.leido();
    return leido?.estado === 'vigente' ? leido : null;
  });
  protected readonly aviso = computed(() => {
    const leido = this.leido();
    return leido && leido.estado !== 'vigente' ? AVISOS[leido.estado] : null;
  });
  /** Everything we would improve: what we saw plus the design of its page. */
  protected readonly oportunidades = computed(() => {
    const ficha = this.vigente()?.ficha;
    return ficha ? ficha.hallazgos.length + ficha.mejoras_web.length : 0;
  });
  protected readonly nombre = computed(() => nombreDe(this.vigente()?.ficha));
  protected readonly whatsappHref = computed(() =>
    whatsappUrl(mensajeDeWhatsapp(this.vigente()?.ficha, this.codigo)),
  );
  protected readonly vence = computed(() => {
    const vigente = this.vigente();
    return vigente ? FECHA.format(vigente.vence) : '';
  });
  protected readonly lugar = computed(() => {
    const negocio = this.vigente()?.ficha.negocio;
    return [negocio?.tipo, negocio?.municipio].filter(Boolean).join(' en ');
  });

  constructor() {
    const meta = inject(Meta);
    const title = inject(Title);
    const tituloAnterior = title.getTitle();
    meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    inject(DestroyRef).onDestroy(() => {
      meta.removeTag('name="robots"');
      title.setTitle(tituloAnterior);
    });
    inject(DOCUMENT).defaultView?.scrollTo?.({ top: 0 });

    this.api.leer(this.codigo).then((leido) => {
      this.leido.set(leido);
      if (leido.estado === 'vigente') {
        title.setTitle(`Diagnóstico de ${nombreDe(leido.ficha)} | Astra Dev`);
      }
    });
  }

  protected async pedirBaja(event: Event): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const motivo = String(new FormData(form).get('motivo') ?? '');
    this.baja.set('enviando');
    const recibida = await this.api.pedirNoContactar(this.codigo, motivo);
    this.baja.set(recibida ? 'enviada' : 'fallida');
  }
}

/** The name when it is reliable; otherwise its kind ("la ferretería"). */
function nombreDe(ficha: Ficha | undefined): string {
  return ficha?.negocio.nombre || ficha?.negocio.articulo || 'su negocio';
}

/** The WhatsApp message prefilled for us, with the code so we know which diagnosis it is. */
export function mensajeDeWhatsapp(ficha: Ficha | undefined, codigo: string): string {
  if (!ficha) {
    return 'Hola, quiero agendar una demo gratis con Astra Dev.';
  }
  return `Hola, vi el diagnóstico de ${nombreDe(ficha)} (código ${codigo}) y quiero agendar la demo gratis.`;
}
