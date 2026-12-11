import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Instrument } from './catalog';
export const getCatalog = createServerFn({ method: 'GET' }).handler(async (): Promise<Instrument[]> => {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('O acervo está temporariamente indisponível.');
  const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
    const headers = new Headers(init?.headers);
    if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
    headers.set('apikey', key);
    return fetch(input, { ...init, headers });
  } } });
  const { data, error } = await client.from('instruments').select('id,number,year,title,summary,category,sphere,instrument_type,status,official_url,verified_at,modifiers,attachments,excerpt,created_at').order('year', { ascending: false });
  if (error) throw new Error('Não foi possível consultar o acervo. Tente novamente.');
  return data as Instrument[];
});
