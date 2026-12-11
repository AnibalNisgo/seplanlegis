import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Instrument } from '@/lib/catalog';
interface LibraryState { favorites: string[]; toggleFavorite: (id: string) => void; imported: Instrument[]; addImported: (records: Instrument[]) => void }
const LibraryContext = createContext<LibraryState | null>(null);
export function LibraryProvider({ children }: { children: ReactNode }) {
 const [favorites, setFavorites] = useState<string[]>([]);
 const [imported, setImported] = useState<Instrument[]>([]);
 return <LibraryContext.Provider value={{ favorites, toggleFavorite: id => setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]), imported, addImported: records => setImported(prev => [...prev, ...records.filter(r => !prev.some(p => p.id === r.id))]) }}>{children}</LibraryContext.Provider>;
}
export function useLibrary() { const value = useContext(LibraryContext); if (!value) throw new Error('Library provider missing'); return value; }
