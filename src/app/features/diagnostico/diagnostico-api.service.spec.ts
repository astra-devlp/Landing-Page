import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { DiagnosticoApi } from './diagnostico-api.service';
import { FICHA_DE_EJEMPLO } from './diagnostico.fixture';

const CODIGO = 'k3x9p2m7q8w4z6r1t5y0';

describe('DiagnosticoApi', () => {
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

  function answerWith(response: Response | Error) {
    const fetchMock = vi.fn(async () => {
      if (response instanceof Error) throw response;
      return response;
    });
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
  }

  const api = () => TestBed.inject(DiagnosticoApi);

  afterEach(() => vi.unstubAllGlobals());

  it('asks Supabase for exactly one sheet by its code, with the anonymous key', async () => {
    const fetchMock = answerWith(
      json({ estado: 'vigente', vence: '2027-03-01T10:00:00-05:00', datos: FICHA_DE_EJEMPLO }),
    );

    await api().leer(CODIGO);

    expect(fetchMock).toHaveBeenCalledWith(
      `${environment.supabaseUrl}/rest/v1/rpc/diagnostico_publico`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: environment.supabaseAnonKey,
          Authorization: `Bearer ${environment.supabaseAnonKey}`,
        },
        body: `{"p_codigo":"${CODIGO}"}`,
      },
    );
  });

  it('returns the sheet and its expiry when it is current', async () => {
    answerWith(
      json({ estado: 'vigente', vence: '2027-03-01T10:00:00-05:00', datos: FICHA_DE_EJEMPLO }),
    );
    expect(await api().leer(CODIGO)).toEqual({
      estado: 'vigente',
      vence: new Date('2027-03-01T10:00:00-05:00'),
      ficha: FICHA_DE_EJEMPLO,
    });
  });

  it('says it expired without showing data', async () => {
    answerWith(json({ estado: 'vencida' }));
    expect(await api().leer(CODIGO)).toEqual({ estado: 'vencida' });
  });

  it('treats an unknown code as missing', async () => {
    answerWith(json(null));
    expect(await api().leer(CODIGO)).toEqual({ estado: 'no_existe' });
  });

  it.each(['', 'corto', 'K3X9P2M7Q8W4Z6R1T5Y0', `${CODIGO}x`, 'k3x9p2m7q8w4z6r1t5y/'])(
    'does not call the network for a malformed code (%s)',
    async (codigo) => {
      const fetchMock = answerWith(json(null));
      expect(await api().leer(codigo)).toEqual({ estado: 'no_existe' });
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it.each<[string, Response | Error]>([
    ['the network fails', new Error('offline')],
    ['Supabase answers an error', json({ message: 'boom' }, 500)],
    ['the answer is not a sheet', json({ estado: 'vigente', vence: 'x', datos: { negocio: 3 } })],
  ])('reports an error when %s', async (_, response) => {
    answerWith(response);
    expect(await api().leer(CODIGO)).toEqual({ estado: 'error' });
  });

  it('fills missing optional lists so the page never breaks', async () => {
    answerWith(
      json({
        estado: 'vigente',
        vence: '2027-03-01T10:00:00Z',
        datos: { negocio: { nombre: 'Rosita' } },
      }),
    );
    const leido = await api().leer(CODIGO);
    expect(leido.estado === 'vigente' && leido.ficha).toEqual({
      negocio: {
        nombre: 'Rosita',
        articulo: 'su negocio',
        tipo: '',
        municipio: '',
        departamento: '',
      },
      origen: '',
      estado_web: '',
      hallazgos: [],
      mejoras_web: [],
      redes: [],
      tecnologias: [],
      propuesta: { beneficio: '', productos: [], caso_real: '' },
    });
  });

  it('leaves a do-not-contact request and says whether it was recorded', async () => {
    const fetchMock = answerWith(json(true));
    expect(await api().pedirNoContactar(CODIGO, '  No me interesa  ')).toBe(true);
    expect(fetchMock).toHaveBeenCalledWith(
      `${environment.supabaseUrl}/rest/v1/rpc/pedir_no_contactar`,
      expect.objectContaining({ body: `{"p_codigo":"${CODIGO}","p_motivo":"No me interesa"}` }),
    );
  });

  it('sends no reason when the box is empty, and reports failures as not recorded', async () => {
    const fetchMock = answerWith(json(true));
    await api().pedirNoContactar(CODIGO, '   ');
    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ body: `{"p_codigo":"${CODIGO}","p_motivo":null}` }),
    );
    answerWith(new Error('offline'));
    expect(await api().pedirNoContactar(CODIGO, '')).toBe(false);
    answerWith(json(false));
    expect(await api().pedirNoContactar(CODIGO, '')).toBe(false);
  });
});
