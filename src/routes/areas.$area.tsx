import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import { catalogQuery } from '@/lib/catalog-query';
import { areas } from '@/lib/catalog';
import { pageHead } from '@/lib/page-head';
import { CatalogList } from '@/components/catalog-list';
export const Route = createFileRoute('/areas/$area')({ head: () => pageHead('Áreas de conhecimento', 'Explore legislação por área de conhecimento.'), loader: ({ context }) => context.queryClient.ensureQueryData(catalogQuery), component: AreaPage });
function AreaPage() { const { area } = Route.useParams(); const selected = areas.find(a => a.slug === area); const { data } = useSuspenseQuery(catalogQuery); return <div className="content-page"><div className="eyebrow">ÁREAS DE CONHECIMENTO</div><h1>{selected?.name ?? 'Área não encontrada'}</h1><p className="page-intro">{selected?.description ?? 'Escolha uma das áreas de conhecimento na navegação.'}</p><div className="results-label"><strong>Instrumentos desta área</strong><Link className="text-link" to="/biblioteca" search={{ category: selected?.name ?? '' }}>Pesquisa avançada <ArrowRight size={16} /></Link></div><CatalogList records={selected ? data.filter(r => r.category === selected.name) : []} /></div>; }
