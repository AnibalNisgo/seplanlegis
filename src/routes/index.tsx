import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Search, BookOpen, ShieldCheck, Layers3, RefreshCw, Sparkles, MapPin, ExternalLink } from 'lucide-react';
import { catalogQuery } from '@/lib/catalog-query';
import { areas, catalogStats } from '@/lib/catalog';
import { areaIcons } from '@/components/app-shell';
import coastalAsset from '@/assets/coastal-city.asset.json';
import { CatalogList } from '@/components/catalog-list';
export const Route = createFileRoute('/')({
 head: () => ({ meta: [{ title: 'SEPLAN Legis — Inteligência Normativa' }, { name: 'description', content: 'Legislação, arquitetura, engenharia e planejamento territorial em um único lugar. Uma biblioteca normativa para Itapoá/SC.' }, { property: 'og:title', content: 'SEPLAN Legis — Inteligência Normativa' }, { property: 'og:description', content: 'O conhecimento transforma cidades. Explore nossa biblioteca normativa.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 loader: ({ context }) => context.queryClient.ensureQueryData(catalogQuery), component: Index,
});
function Index() {
 const { data } = useSuspenseQuery(catalogQuery);
 const stats = catalogStats(data);
 const [q, setQ] = useState('');
 const navigate = useNavigate();
 const metrics = [{ value: stats.total, label: 'Instrumentos catalogados', icon: BookOpen, note: 'Conhecimento organizado' }, { value: stats.verified, label: 'Normas com vigência verificada', icon: ShieldCheck, note: 'Segurança para consultar' }, { value: stats.areas, label: 'Áreas de conhecimento', icon: Layers3, note: 'Uma visão multidisciplinar' }, { value: stats.updates, label: 'Atualizações legislativas', icon: RefreshCw, note: 'Modificações catalogadas' }];
 return <div className="overview"><motion.section className="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5 }}><img className="hero-photo" src={coastalAsset.url} alt="Vista ilustrativa de uma cidade litorânea" width={1792} height={1008} fetchPriority="high" /><div className="hero-shade" /><div className="hero-content"><div className="hero-eyebrow"><span /> CONHECIMENTO QUE ORIENTA O FUTURO</div><h1>O conhecimento<br />transforma <em>cidades.</em></h1><p>Uma biblioteca inteligente que conecta legislação,<br className="desktop-break" /> engenharia, arquitetura e planejamento urbano.</p><form className="hero-search" onSubmit={e => { e.preventDefault(); navigate({ to: '/biblioteca', search: { q } }); }}><Search size={21} /><input aria-label="Pesquisar no acervo" placeholder="Busque leis, artigos, assuntos ou palavras-chave..." value={q} onChange={e => setQ(e.target.value)} /><button type="submit">Pesquisar <ArrowRight size={17} /></button></form><div className="hero-suggestions"><span>Explore:</span>{['Plano diretor', 'Acessibilidade', 'Meio ambiente'].map(term => <Link key={term} to="/biblioteca" search={{ q: term }}>{term}<ArrowUpRight size={11} /></Link>)}</div></div><div className="hero-location"><MapPin size={13} /><span>Paisagem litorânea ilustrativa</span></div></motion.section>
 <section className="metrics" aria-label="Indicadores do acervo">{metrics.map(metric => <div className="metric" key={metric.label}><div className="metric-top"><span>{String(metric.value).padStart(2, '0')}</span><metric.icon size={21} /></div><strong>{metric.label}</strong><small>{metric.note}</small></div>)}</section>
 <section className="areas-section"><div className="section-heading"><div><div className="eyebrow">CONEXÕES QUE AMPLIAM SEU OLHAR</div><h2>Explore por área de conhecimento</h2><p>Diferentes perspectivas. Uma cidade melhor planejada.</p></div><Link to="/biblioteca" className="text-link">Explorar biblioteca <ArrowUpRight size={16} /></Link></div><div className="area-grid">{areas.map((area, i) => { const Icon = areaIcons[i] ?? BookOpen; return <Link to="/areas/$area" params={{ area: area.slug }} key={area.slug} className="area-card"><div className="area-card-top"><span className="area-icon"><Icon size={24} strokeWidth={1.5} /></span><ArrowUpRight size={18} /></div><h3>{area.name}</h3><p>{area.description}</p><span className="area-count">{data.filter(r => r.category === area.name).length} instrumentos <ArrowRight size={14} /></span></Link>; })}</div></section>
 <section className="recent-section"><div className="section-heading"><div><div className="eyebrow">INFORMAÇÃO QUE FUNDAMENTA DECISÕES</div><h2>Em destaque na biblioteca</h2><p>Referências essenciais para conhecer e transformar o território.</p></div><Link to="/biblioteca" className="text-link">Ver todos <ArrowRight size={16} /></Link></div><CatalogList records={data.slice(0, 3)} /></section>
 <section className="editorial-note"><span className="note-icon"><ShieldCheck size={26} /></span><div><h3>Informação responsável. Decisões conscientes.</h3><p>Referências municipais e federais com links de origem preservados. A vigência não é presumida: consulte o texto integral e suas alterações na fonte oficial.</p></div><a href="https://www.itapoa.sc.gov.br/" target="_blank" rel="noreferrer">Portal de Itapoá <ExternalLink size={15} /></a></section>
 </div>;
}
