import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { DiagnosticoApi } from './diagnostico-api.service';
import { Diagnostico as Pagina } from './diagnostico';
import { FICHA_DE_EJEMPLO } from './diagnostico.fixture';
import { Diagnostico } from './diagnostico.models';

const CODIGO = 'k3x9p2m7q8w4z6r1t5y0';
const VIGENTE: Diagnostico = {
  estado: 'vigente',
  vence: new Date('2027-03-01T15:00:00Z'),
  ficha: FICHA_DE_EJEMPLO,
};

describe('Diagnostico page', () => {
  let api: { leer: ReturnType<typeof vi.fn>; pedirNoContactar: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    localStorage.setItem('astra-lang', 'es');
    api = { leer: vi.fn(async () => VIGENTE), pedirNoContactar: vi.fn(async () => true) };
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), { provide: DiagnosticoApi, useValue: api }],
    });
  });

  async function abrir(respuesta: Diagnostico | Promise<Diagnostico> = VIGENTE) {
    api.leer.mockReturnValue(Promise.resolve(respuesta));
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/d/${CODIGO}`, Pagina);
    await harness.fixture.whenStable();
    harness.detectChanges();
    const fixture = harness.fixture;
    const html = harness.routeNativeElement as HTMLElement;
    return { fixture, html, texto: () => html.textContent?.replace(/\s+/g, ' ') ?? '' };
  }

  it('is served at /d/<code> and reads that code', async () => {
    await abrir();
    expect(TestBed.inject(Router).url).toBe(`/d/${CODIGO}`);
    expect(api.leer).toHaveBeenCalledWith(CODIGO);
  });

  it('shows a loading state while it reads the sheet', async () => {
    const { texto } = await abrir(new Promise(() => {}));
    expect(texto()).toContain('Cargando su diagnóstico');
  });

  it('shows what we saw, what it costs, how we solve it and a WhatsApp call to action', async () => {
    const { html, texto } = await abrir();
    expect(html.querySelector('h1')?.textContent).toContain('Ferretería El Tornillo');
    expect(texto()).toContain(
      'Encontramos su negocio en Google Maps buscando ferreterías en Envigado',
    );
    expect(texto()).toContain('No vende en línea');
    expect(texto()).toContain('los pedidos que llegan fuera de horario se pierden');
    expect(texto()).toContain('Sistema POS con inventario');
    expect(texto()).toContain('Adaptar el diseño al celular');
    const ctas = [...html.querySelectorAll<HTMLAnchorElement>('a[data-cta="whatsapp"]')];
    expect(ctas.length).toBeGreaterThanOrEqual(2);
    const url = new URL(ctas[0].href);
    expect(url.origin + url.pathname).toBe('https://wa.me/573135600641');
    expect(url.searchParams.get('text')).toBe(
      `Hola, vi el diagnóstico de Ferretería El Tornillo (código ${CODIGO}) y quiero agendar la demo gratis.`,
    );
  });

  it('tells where the data came from, until when the page is valid and links to the data policy', async () => {
    const { html, texto } = await abrir();
    expect(texto()).toContain('Esta página está disponible hasta el 1 de marzo de 2027');
    expect(html.querySelector<HTMLAnchorElement>('a[href="/politica-de-datos"]')).not.toBeNull();
  });

  it('is kept out of search engines and named after the business', async () => {
    await abrir();
    expect(TestBed.inject(Meta).getTag('name="robots"')?.content).toBe('noindex, nofollow');
    expect(TestBed.inject(Title).getTitle()).toBe(
      'Diagnóstico de Ferretería El Tornillo | Astra Dev',
    );
  });

  it('names the business by its kind when the name is not reliable', async () => {
    const ficha = { ...FICHA_DE_EJEMPLO, negocio: { ...FICHA_DE_EJEMPLO.negocio, nombre: '' } };
    const { html } = await abrir({ ...VIGENTE, ficha });
    expect(html.querySelector('h1')?.textContent).toContain('la ferretería');
  });

  it.each<[Diagnostico, string]>([
    [{ estado: 'no_existe' }, 'No encontramos este diagnóstico'],
    [{ estado: 'vencida' }, 'Este diagnóstico ya venció'],
    [{ estado: 'error' }, 'No pudimos cargar su diagnóstico'],
  ])('explains the %o state and still offers WhatsApp', async (respuesta, titulo) => {
    const { html, texto } = await abrir(respuesta);
    expect(texto()).toContain(titulo);
    expect(html.querySelector('a[data-cta="whatsapp"]')).not.toBeNull();
    expect(html.querySelector('#no-contactar')).toBeNull();
  });

  it('leaves a do-not-contact request and confirms it', async () => {
    const { fixture, html, texto } = await abrir();
    html.querySelector<HTMLButtonElement>('#no-contactar-abrir')!.click();
    fixture.detectChanges();
    const motivo = html.querySelector<HTMLTextAreaElement>('#no-contactar textarea')!;
    motivo.value = 'Ya tenemos sistema';
    html.querySelector<HTMLFormElement>('#no-contactar')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(api.pedirNoContactar).toHaveBeenCalledWith(CODIGO, 'Ya tenemos sistema');
    expect(texto()).toContain('Listo: no volveremos a contactarlo');
    expect(html.querySelector('#no-contactar')).toBeNull();
  });

  it('says so when the request could not be recorded', async () => {
    api.pedirNoContactar.mockResolvedValue(false);
    const { fixture, html, texto } = await abrir();
    html.querySelector<HTMLButtonElement>('#no-contactar-abrir')!.click();
    fixture.detectChanges();
    html.querySelector<HTMLFormElement>('#no-contactar')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(texto()).toContain('No pudimos registrar su solicitud');
    expect(html.querySelector('#no-contactar')).not.toBeNull();
  });
});
