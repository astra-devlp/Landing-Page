// Pre-build step: writes the Supabase URL and anonymous key of the deploy into src/environments/environment.ts.
// Runs before `npm run build` (Netlify). Without SUPABASE_URL and SUPABASE_ANON_KEY it leaves the example values,
// so local builds and the repository never carry the real ones.
import { readFile, writeFile } from 'node:fs/promises';

const FILE = 'src/environments/environment.ts';
const url = (process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
const key = (process.env.SUPABASE_ANON_KEY || '').trim();

if (!url || !key) {
  console.warn(
    '[write-environment] SUPABASE_URL/SUPABASE_ANON_KEY not set: the diagnosis page keeps the example.',
  );
} else if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || !/^[A-Za-z0-9._-]+$/.test(key)) {
  throw new Error(
    '[write-environment] SUPABASE_URL must be https://<project>.supabase.co and the key a plain token',
  );
} else {
  const source = await readFile(FILE, 'utf8');
  const written = source
    .replace(/supabaseUrl: '[^']*'/, `supabaseUrl: '${url}'`)
    .replace(/supabaseAnonKey: '[^']*'/, `supabaseAnonKey: '${key}'`);
  await writeFile(FILE, written);
  console.log('[write-environment] Supabase settings written for the diagnosis page.');
}
