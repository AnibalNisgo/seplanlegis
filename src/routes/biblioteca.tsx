import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { z } from 'zod';
import { Search, SlidersHorizontal, Upload, ExternalLink, X } from 'lucide-react';
import { catalogQuery } from '@/lib/catalog-query';
import { areas, filterCatalog, type Instrument } from '@/lib/catalog';
import { pageHead } from '@/lib/page-head';
import { CatalogList } from '@/components/catalog-list';
import { useLibrary } from '@/components/library-context';
import { ManualImport } from '@/components/manual-import';
import { SaplSearch } from '@/components/sapl-search';
export const Route = createFileRoute('/biblioteca')({ validateSearch: z.object({ q: z.string().optional(), category: z.string().optional(), sphere: z.string().optional(), year: z.string().optional(), status: z.string().optional(), type: z.string().optional() }), head: () => pageHead('Biblioteca normativa', 'Consulte instrumentos normativos por esfera, assunto, ano e vigência.'), loader: ({ context }) => context.queryClient.ensureQueryData(catalogQuery), component: Library });
function Library() {
 const { data } = useSuspenseQuery(catalogQuery); const filters = Route.useSearch(); const navigate = Route.useNavigate();
 const { imported } = useLibrary(); const all = [...data, ...imported];
 const [query, setQuery] = useState(filters.q ?? ''); const [importOpen, setImportOpen] = useState(false);
 const records = filterCatalog(all, filters);
 return <div className="content-page"><div className="page-heading"><div><div className="eyebrow">CONHECIMENTO AO SEU ALCANCE</div><h1>Biblioteca normativa</h1><p>Encontre a referência certa para fundamentar sua próxima decisão.</p></div><button className="secondary-button" onClick={() => setImportOpen(true)}><Upload size={17} />Importar documento</button></div>
 <form className="library-search" onSubmit={e => { e.preventDefault(); navigate({ search: prev => ({ ...prev, q: query || undefined }) }); }}><Search size={20} /><input aria-label="Pesquisar instrumentos" placeholder="Lei, artigo, assunto ou palavra-chave" value={query} onChange={e => setQuery(e.target.value)} /><button className="primary-button" type="submit">Pesquisar <Search size={16} /></button></form>
 <div className="filters"><span><SlidersHorizontal size={16} />Filtrar por</span>{([{ key: 'sphere', label: 'Esfera', values: ['Municipal', 'Estadual', 'Federal'] }, { key: 'category', label: 'Assunto', values: areas.map(a => a.name) }, { key: 'type', label: 'Instrumento', values: [...new Set(all.map(r => r.instrument_type))] }, { key: 'year', label: 'Ano', values: [...new Set(all.map(r => String(r.year)))].sort().reverse() }, { key: 'status', label: 'Vigência', values: ['A verificar', 'Vigente', 'Revogada'] }] as const).map(filter => <select aria-label={filter.label} key={filter.key} value={filters[filter.key] ?? ''} onChange={e => navigate({ search: prev => ({ ...prev, [filter.key]: e.target.value || undefined }) })}><option value="">{filter.label}</option>{filter.values.map(value => <option key={value}>{value}</option>)}</select>)}<Link to="/biblioteca" className="text-link">Limpar</Link></div>
 <div className="results-label"><strong>{records.length} instrumentos encontrados</strong><span>Ordenados por ano · mais recentes primeiro</span></div><CatalogList records={records} />
 <SaplSearch initialQuery={filters.q ?? ''} />
 <div className="source-footnote">A situação “A verificar” não indica revogação. Consulte a vigência, anexos e modificações na fonte oficial.</div>{importOpen && <ManualImport onClose={() => setImportOpen(false)} />}
 </div>;
}
