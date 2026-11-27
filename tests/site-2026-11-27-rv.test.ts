/** Tour 22 : la phrase sous « Beitrag » compare les trois tarifs du choix et nomme le moins cher pour le Gewinn tapé. */
import { describe, expect, it } from 'vitest';
import { rvGuenstigsterText } from '../src/components/calc/AbgabenRechner';
import { getSpec } from '../src/lib/mini-specs';

const n = (s: string) => s.replace(/[  ]/g, ' ');
describe('rvGuenstigsterText (2026)', () => {
  it('22 000 € : « Nach Gewinn » (341 €) sous le demi-tarif (368 €), condition et renvoi DRV', () => {
    const t = n(rvGuenstigsterText(22000, 2026, 'de'));
    expect(t).toMatch(/^Am günstigsten für Ihren Gewinn: „Nach Gewinn“ mit 341 €/);
    expect(t).toContain('nur mit Steuerbescheid');
    expect(t).toContain('halbe Regelbeitrag (368 €)');
    expect(t).toContain('Deutsche Rentenversicherung');
  });
  it('32 000 € : demi-tarif (368 €), puis « Nach Gewinn » (496 €) sous le Regelbeitrag (736 €)', () => {
    const t = n(rvGuenstigsterText(32000, 2026, 'de'));
    expect(t).toMatch(/^Am günstigsten für Ihren Gewinn: der halbe Regelbeitrag mit 368 €/);
    expect(t).toContain('Gründungsjahr und 3 Jahre danach');
    expect(t).toContain('Danach: „Nach Gewinn“ mit 496 € (mit Steuerbescheid), weniger als der Regelbeitrag (736 €)');
  });
  it('48 000 € : demi-tarif (368 €), puis le Regelbeitrag (736 €), « Nach Gewinn » plus cher (744 €)', () => {
    const t = n(rvGuenstigsterText(48000, 2026, 'de'));
    expect(t).toMatch(/^Am günstigsten für Ihren Gewinn: der halbe Regelbeitrag mit 368 €/);
    expect(t).toContain('Danach: der Regelbeitrag mit 736 € (ohne Nachweis); „Nach Gewinn“ wäre 744 €');
  });
  it('versicherungsfrei : pas de phrase ; anglais présent', () => {
    expect(rvGuenstigsterText(6000, 2026, 'de')).toBe('');
    expect(n(rvGuenstigsterText(22000, 2026, 'en'))).toMatch(/^Cheapest for your profit: income-based, €?341/);
  });
  it('même nom « Nach Gewinn » dans le mini Rente', () => {
    const labels = getSpec('rv', 'de').inputs.find((i) => i.id === 'modus')!.options!.map((o) => o.label);
    expect(labels).toContain('Nach Gewinn (mit Steuerbescheid)');
  });
});
