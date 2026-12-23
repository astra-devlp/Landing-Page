/**
 * The public sheet of one business at /d/<code>, as bot_tiendas publishes it (bot/diagnosticos.py, version 1).
 * Only public data of the business: never phones, emails or notes. The texts come in Spanish from the bot.
 */
export interface Ficha {
  negocio: {
    nombre: string;
    /** How to name it when the name is not reliable: "la ferretería". */
    articulo: string;
    tipo: string;
    municipio: string;
    departamento: string;
  };
  /** Where we found the business (Ley 1581: duty to inform). */
  origen: string;
  estado_web: string;
  /** What we saw, and what it costs the business day to day. */
  hallazgos: { titulo: string; costo: string }[];
  mejoras_web: string[];
  redes: string[];
  tecnologias: string[];
  propuesta: { beneficio: string; productos: string[]; caso_real: string };
}

export type Diagnostico =
  | { estado: 'vigente'; vence: Date; ficha: Ficha }
  | { estado: 'vencida' }
  | { estado: 'no_existe' }
  | { estado: 'error' };

/** The route segment: astradevlp.com/d/<code>. */
export const DIAGNOSTICO_PATH = 'd';

/** 20 lowercase letters and digits, as the bot draws them. */
export const CODIGO_VALIDO = /^[a-z0-9]{20}$/;
