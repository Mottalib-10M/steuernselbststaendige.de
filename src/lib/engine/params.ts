/** Werte 2026 und 2027, einmal aus `data/params-2026.json` gelesen (RECETTE §4). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
export type Jahr = 2026 | 2027;
export const JAHRE: Jahr[] = [2026, 2027];
export type JahresWerte = (typeof raw.jahre)['2026'];
/** Werte eines Jahres. */
export const J = (j: Jahr): JahresWerte => raw.jahre[String(j) as '2026'] as JahresWerte;
