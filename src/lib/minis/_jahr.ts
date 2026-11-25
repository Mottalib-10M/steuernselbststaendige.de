/** Champs communs : l'année (2026 / 2027). Fichier ignoré par le registre (préfixe « _ »). */
import type { MiniInput } from '../mini-types';
import type { Jahr } from '../engine/params';
import { T, type L } from './_kit';
export const jahrFeld = (l: L, avance = true): MiniInput => ({ id: 'jahr', label: T(l, 'Jahr', 'Year'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: T(l, '2027 (beschlossene Werte)', '2027 (adopted figures)') }], avance });
export const jahrVon = (v: Record<string, number>): Jahr => (v.jahr === 2027 ? 2027 : 2026);
