import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Star, ArrowRight } from 'lucide-react';
import { catalogQuery } from '@/lib/catalog-query';
import { pageHead } from '@/lib/page-head';
import { CatalogList } from '@/components/catalog-list';
import { useLibrary } from '@/components/library-context';
export const Route = createFileRoute('/favoritos')({ head: () => pageHead('Favoritos', 'Organize referências para a sua consulta atual, sem criar uma conta.'), loader: ({ context }) => context.queryClient.ensureQueryData(catalogQuery), component: Favorites });
function Favorites() { const { data } = useSuspenseQuery(catalogQuery); const { favorites, imported } = useLibrary(); const records = [...data,...imported].filter(r => favorites.includes(r.id)); return <div className="content-page"><div className="eyebrow">SUA SELEÇÃO DE REFERÊNCIAS</div><h1>Favoritos</h1><p className="page-intro">Uma seleção para sua consulta atual. Sem conta, os favoritos são temporários e se encerram ao recarregar a página.</p>{records.length ? <CatalogList records={records} /> : <div className="empty-state"><Star size={32} /><h3>Suas próximas referências começam aqui</h3><p>Abra um instrumento e selecione “Adicionar aos favoritos”.</p><Link className="primary-button" to="/biblioteca">Explorar biblioteca <ArrowRight size={16} /></Link></div>}</div>; }
