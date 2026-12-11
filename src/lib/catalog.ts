export interface Instrument {
  id: string; number: string; year: number; title: string; summary: string; category: string; sphere: string; instrument_type: string; status: string; official_url: string; verified_at: string | null; modifiers: string[]; attachments: { name: string; url: string }[]; excerpt: string | null; created_at: string;
}
export const areas = [
  { slug: 'planejamento-urbano', name: 'Planejamento urbano', description: 'Diretrizes para cidades mais equilibradas e sustentáveis.', icon: 'city' },
  { slug: 'codigo-de-obras', name: 'Código de Obras', description: 'Parâmetros e normas para construir com responsabilidade.', icon: 'ruler' },
  { slug: 'zoneamento', name: 'Zoneamento', description: 'Uso e ocupação do solo, territórios e possibilidades.', icon: 'map' },
  { slug: 'acessibilidade', name: 'Acessibilidade', description: 'Espaços inclusivos, autonomia e acesso para todos.', icon: 'access' },
  { slug: 'meio-ambiente', name: 'Meio ambiente', description: 'Proteção dos recursos naturais e equilíbrio ambiental.', icon: 'leaf' },
  { slug: 'seguranca-contra-incendio', name: 'Segurança contra incêndio', description: 'Prevenção e proteção para espaços mais seguros.', icon: 'shield' },
];
export interface CatalogFilters { q?: string | undefined; category?: string | undefined; sphere?: string | undefined; year?: string | undefined; status?: string | undefined; type?: string | undefined }
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function filterCatalog(records: Instrument[], filters: CatalogFilters) {
  return records.filter(r => (!filters.q || normalize(`${r.title} ${r.number} ${r.year} ${r.summary} ${r.category} ${r.excerpt ?? ''}`).includes(normalize(filters.q))) && (!filters.category || r.category === filters.category) && (!filters.sphere || r.sphere === filters.sphere) && (!filters.year || String(r.year) === filters.year) && (!filters.status || r.status === filters.status) && (!filters.type || r.instrument_type === filters.type));
}
export function catalogStats(records: Instrument[]) {
  return { total: records.length, verified: records.filter(r => r.verified_at !== null).length, areas: new Set(records.map(r => r.category)).size, updates: records.reduce((n, r) => n + r.modifiers.length, 0) };
}
