import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
const normaSchema = z.object({ id: z.number(), numero: z.string(), ano: z.number(), ementa: z.string(), texto_integral: z.string().nullable().optional(), indexacao: z.string().nullable().optional(), data_vigencia: z.string().nullable().optional(), data_ultima_atualizacao: z.string().nullable().optional() });
export const searchSapl = createServerFn({ method: 'GET' }).inputValidator(z.object({ q: z.string().max(200), page: z.number().int().min(1).max(500).default(1) })).handler(async ({ data }) => {
 try {
  const url = new URL('https://sapl.itapoa.sc.leg.br/api/norma/normajuridica/'); url.searchParams.set('ementa__icontains', data.q); url.searchParams.set('page', String(data.page));
  const response = await fetch(url, { signal: AbortSignal.timeout(12000), headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('SAPL unavailable');
  const raw = z.object({ results: z.array(normaSchema), pagination: z.object({ total_entries: z.number(), total_pages: z.number() }) }).parse(await response.json());
  return { error: '', total: raw.pagination.total_entries, pages: raw.pagination.total_pages, records: raw.results.map(r => ({ id: r.id, number: r.numero, year: r.ano, summary: r.ementa, url: `https://sapl.itapoa.sc.leg.br/norma/${r.id}`, document: (r.texto_integral ?? '').replace(/^http:/, 'https:'), updated: r.data_ultima_atualizacao ?? null })) };
 } catch { return { error: 'O SAPL está temporariamente indisponível. Consulte o portal oficial ou importe uma referência para esta sessão.', total: 0, pages: 0, records: [] }; }
});
