import { Link } from '@tanstack/react-router';
import { ArrowUpRight, FileText, Search, ShieldCheck } from 'lucide-react';
import type { Instrument } from '@/lib/catalog';
export function CatalogList({ records }: { records: Instrument[] }) {
  if (!records.length) return <div className="empty-state"><Search size={30} /><h3>Nenhum instrumento encontrado</h3><p>Experimente outro termo ou ajuste os filtros da pesquisa.</p></div>;
  return <div className="document-list">{records.map(record => <Link className="document-row" key={record.id} to="/instrumentos/$id" params={{ id: record.id }}><span className="document-icon"><FileText size={23} /></span><div className="document-content"><div className="document-meta"><span>{record.category}</span><span>•</span><span>{record.sphere}</span></div><h3>{record.instrument_type} nº {record.number}/{record.year} <span>— {record.title}</span></h3><p>{record.summary}</p><div className="document-bottom"><span className={`verification ${record.verified_at ? 'verified' : ''}`}><ShieldCheck size={13} />{record.status}</span><span>Fonte: {record.sphere === 'Municipal' ? 'SAPL Itapoá' : 'Presidência da República'}</span></div></div><ArrowUpRight size={19} className="document-arrow" /></Link>)}</div>;
}
