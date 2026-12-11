import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { RefreshCw, ExternalLink } from 'lucide-react';
import { catalogQuery } from '@/lib/catalog-query';
import { pageHead } from '@/lib/page-head';
import { CatalogList } from '@/components/catalog-list';
export const Route = createFileRoute('/atualizacoes')({ head: () => pageHead('Atualizações legislativas', 'Acompanhe instrumentos modificadores e consulte o histórico oficial.'), loader: ({ context }) => context.queryClient.ensureQueryData(catalogQuery), component: Updates });
function Updates() { const { data } = useSuspenseQuery(catalogQuery); const updated = data.filter(r => r.modifiers.length > 0); return <div className="content-page"><div className="eyebrow">UM ACERVO EM MOVIMENTO</div><h1>Atualizações legislativas</h1><p className="page-intro">Alterações identificadas no acervo, sempre acompanhadas de sua origem oficial.</p>{updated.length ? <CatalogList records={updated} /> : <div className="empty-state"><RefreshCw size={30} /><h3>Nenhuma alteração verificada no acervo</h3><p>O histórico de vigência não é inferido pela data de publicação. Consulte os vínculos de cada norma no SAPL.</p><a href="https://sapl.itapoa.sc.leg.br/norma/pesquisar" className="primary-button" target="_blank" rel="noreferrer">Consultar histórico no SAPL <ExternalLink size={16} /></a></div>}<div className="source-footnote">Esta página não representa monitoramento automático de todos os diários oficiais.</div></div>; }
