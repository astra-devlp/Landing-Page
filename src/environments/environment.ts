/**
 * Public settings of the site. The Supabase URL and anonymous key below are EXAMPLES: the real ones are never
 * committed. On Netlify, set SUPABASE_URL and SUPABASE_ANON_KEY and `npm run build` writes them here
 * (scripts/write-environment.mjs). The anonymous key is public by design: with it the browser can only call
 * diagnostico_publico and pedir_no_contactar, never read the tables.
 */
export const environment = {
  supabaseUrl: 'https://tu-proyecto.supabase.co',
  supabaseAnonKey: 'clave-anonima-de-ejemplo',
};
