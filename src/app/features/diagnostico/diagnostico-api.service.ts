import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CODIGO_VALIDO, Diagnostico, Ficha } from './diagnostico.models';

/**
 * Reads one diagnosis from Supabase with the anonymous key. The database only lets it call two functions:
 * diagnostico_publico (one sheet by its exact code) and pedir_no_contactar (leave a request the bot processes).
 * Never throws: a failed call is an `error` state.
 */
@Injectable({ providedIn: 'root' })
export class DiagnosticoApi {
  async leer(codigo: string): Promise<Diagnostico> {
    if (!CODIGO_VALIDO.test(codigo)) {
      return { estado: 'no_existe' };
    }
    try {
      return leerRespuesta(await this.rpc('diagnostico_publico', { p_codigo: codigo }));
    } catch {
      return { estado: 'error' };
    }
  }

  /** True when the request was recorded. */
  async pedirNoContactar(codigo: string, motivo: string): Promise<boolean> {
    try {
      const recibido = await this.rpc('pedir_no_contactar', {
        p_codigo: codigo,
        p_motivo: motivo.trim() || null,
      });
      return recibido === true;
    } catch {
      return false;
    }
  }

  private async rpc(funcion: string, cuerpo: object): Promise<unknown> {
    const { supabaseUrl, supabaseAnonKey } = environment;
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/${funcion}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      body: JSON.stringify(cuerpo),
    });
    if (!response.ok) {
      throw new Error(`Supabase ${response.status}`);
    }
    return response.json();
  }
}

/** Parses what diagnostico_publico answered, once, where it enters the app. Throws if it is not a sheet. */
function leerRespuesta(respuesta: unknown): Diagnostico {
  if (respuesta === null) {
    return { estado: 'no_existe' };
  }
  const r = objeto(respuesta);
  if (r['estado'] === 'vencida') {
    return { estado: 'vencida' };
  }
  const vence = new Date(texto(r['vence']));
  if (r['estado'] !== 'vigente' || Number.isNaN(vence.getTime())) {
    throw new Error('not a diagnosis');
  }
  return { estado: 'vigente', vence, ficha: leerFicha(objeto(r['datos'])) };
}

function leerFicha(d: Record<string, unknown>): Ficha {
  const negocio = objeto(d['negocio']);
  const propuesta = objeto(d['propuesta'] ?? {});
  return {
    negocio: {
      nombre: texto(negocio['nombre']),
      articulo: texto(negocio['articulo']) || 'su negocio',
      tipo: texto(negocio['tipo']),
      municipio: texto(negocio['municipio']),
      departamento: texto(negocio['departamento']),
    },
    origen: texto(d['origen']),
    estado_web: texto(d['estado_web']),
    hallazgos: lista(d['hallazgos'])
      .map((h) => objeto(h))
      .filter((h) => texto(h['titulo']))
      .map((h) => ({ titulo: texto(h['titulo']), costo: texto(h['costo']) })),
    mejoras_web: textos(d['mejoras_web']),
    redes: textos(d['redes']),
    tecnologias: textos(d['tecnologias']),
    propuesta: {
      beneficio: texto(propuesta['beneficio']),
      productos: textos(propuesta['productos']),
      caso_real: texto(propuesta['caso_real']),
    },
  };
}

function objeto(valor: unknown): Record<string, unknown> {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) {
    throw new Error('expected an object');
  }
  return valor as Record<string, unknown>;
}

const texto = (valor: unknown): string => (typeof valor === 'string' ? valor.trim() : '');
const lista = (valor: unknown): unknown[] => (Array.isArray(valor) ? valor : []);
const textos = (valor: unknown): string[] => lista(valor).map(texto).filter(Boolean);
