/** Reproches des tours 15 à 17 : menu Rechner/Gewerbesteuer/Vorauszahlung, Rente d'office (§ 2 SGB VI), une période. */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { navCategories, navDirect } from '../src/i18n/nav';
import { PAGES } from '../src/lib/guides';
import AbgabenRechner, { FREI, RV_PFLICHT } from '../src/components/calc/AbgabenRechner';

describe('menu par situation', () => {
  it('chaque page est dans une rubrique, et Rechner, Gewerbesteuer, Vorauszahlung sont en tête', () => {
    const ids = navCategories('de').flatMap((c) => c.links.map((l) => l.href));
    expect(ids).toHaveLength(PAGES.length);
    expect(navDirect('de').map((l) => l.label)).toEqual(['Rechner', 'Gewerbesteuer', 'Vorauszahlung']);
    expect(navDirect('de')[1].href).toMatch(/#gewerbesteuer$/);
  });
});

describe('Abgabenrechner', () => {
  it('Handwerk, Hebamme/Physio, Lehrer/Coach : Rente Pflicht ; Heil- und Lehrberufe ohne Gewerbesteuer', () => {
    expect(RV_PFLICHT).toEqual(['handwerk', 'heil', 'lehre']);
    expect(FREI).toContain('heil'); expect(FREI).toContain('lehre'); expect(FREI).not.toContain('handwerk');
  });
  it('une seule période affichée (le mois par défaut)', () => {
    const h = renderToStaticMarkup(createElement(AbgabenRechner, { lang: 'de' }));
    expect(h).toContain('Bleibt Ihnen im Monat');
    expect(h).not.toMatch(/im Jahr nach Steuern|\(im Jahr\)/);
    expect(h).toMatch(/data-hebesatz[^>]*>München 490/);
  });
});
