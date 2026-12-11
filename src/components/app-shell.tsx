import { Link, useRouterState } from '@tanstack/react-router';
import { useState, useEffect, type ReactNode } from 'react';
import { ArrowUpRight, BookOpen, Building2, ChevronRight, CircleHelp, Flame, Grid2X2, Leaf, Map, Menu, Moon, PanelLeftClose, Ruler, ShieldCheck, Sparkles, Star, Sun, X, Accessibility, Bell, MapPin } from 'lucide-react';
import { areas } from '@/lib/catalog';
export const areaIcons = [Building2, Ruler, Map, Accessibility, Leaf, Flame];
export function AppShell({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  useEffect(() => { setOpen(false); }, [pathname]);
  return <div className="app-layout">
    {open && <button className="sidebar-scrim" aria-label="Fechar navegação" onClick={() => setOpen(false)} />}
    <aside className={`sidebar ${open ? 'is-open' : ''}`}>
      <Link to="/" className="brand" aria-label="SEPLAN Legis — início"><span className="brand-symbol"><BookOpen size={23} /></span><span><strong>SEPLAN<span> Legis</span></strong><small>INTELIGÊNCIA NORMATIVA</small></span></Link>
      <div className="workspace-label"><span className="status-dot" /> ITAPOÁ, SANTA CATARINA</div>
      <div className="nav-label">EXPLORAR</div>
      <nav aria-label="Navegação principal">
        <Link to="/" activeOptions={{ exact: true }} className="nav-link" activeProps={{ className: 'nav-link active' }}><Grid2X2 size={18} />Visão geral<ChevronRight size={15} className="nav-chevron" /></Link>
        <Link to="/biblioteca" className="nav-link" activeProps={{ className: 'nav-link active' }}><BookOpen size={18} />Biblioteca normativa</Link>
        <div className="nav-label subjects-label">ÁREAS DE CONHECIMENTO</div>
        {areas.map((area, i) => { const Icon = areaIcons[i] ?? Building2; return <Link key={area.slug} to="/areas/$area" params={{ area: area.slug }} className="nav-link" activeProps={{ className: 'nav-link active' }}><Icon size={18} />{area.name}</Link>; })}
        <div className="nav-divider" />
        <Link to="/favoritos" className="nav-link" activeProps={{ className: 'nav-link active' }}><Star size={18} />Favoritos</Link>
        <Link to="/atualizacoes" className="nav-link" activeProps={{ className: 'nav-link active' }}><Bell size={18} />Atualizações legislativas</Link>
      </nav>
      <div className="sidebar-bottom"><div className="trust-note"><ShieldCheck size={23} /><strong>Conhecimento com confiança</strong><p>Fontes oficiais. Informação clara.<br />Decisões mais seguras.</p></div><div className="sidebar-footer"><span>SEPLAN Legis <small>v1.0</small></span><PanelLeftClose size={17} /></div></div>
    </aside>
    <div className="main-column"><header className="topbar"><div className="breadcrumb"><button className="mobile-menu icon-button" aria-label="Abrir navegação" onClick={() => setOpen(true)}><Menu size={21} /></button><span>Inteligência normativa</span><ChevronRight size={13} /><strong>{pathname === '/' ? 'Visão geral' : pathname.includes('instrumentos') ? 'Leitor de legislação' : pathname === '/biblioteca' ? 'Biblioteca normativa' : pathname === '/favoritos' ? 'Favoritos' : pathname === '/atualizacoes' ? 'Atualizações legislativas' : 'Áreas de conhecimento'}</strong></div><div className="top-actions"><span className="public-badge"><span className="status-dot" /> Acervo público</span><span className="top-separator" />{ready && <button className="icon-button" aria-label={dark ? 'Ativar modo claro' : 'Ativar modo escuro'} onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>}<Link to="/favoritos" className="icon-button" aria-label="Abrir favoritos"><Star size={18} /></Link><span className="location-avatar">SC</span></div></header>
    <main>{children}</main><footer className="page-footer"><span>© {new Date().getFullYear()} SEPLAN Legis <span className="footer-dot">·</span> Inteligência para transformar cidades.</span><span><MapPin size={13} /> Itapoá / SC</span></footer></div>
  </div>;
}
