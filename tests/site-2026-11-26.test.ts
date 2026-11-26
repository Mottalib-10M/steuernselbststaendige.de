/** Reproches des tours 15 à 17 : menu Rechner/Gewerbesteuer/Vorauszahlung, Rente d'office (§ 2 SGB VI), une période. */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { navCategories, navDirect } from '../src/i18n/nav';
import { PAGES } from '../src/lib/guides';
import AbgabenRechner, { FREI, RV_PFLICHT } from '../src/components/calc/AbgabenRechner';

describe('menu par situation', () => {
  it('chaque page est dans une rubrique, et Rechner, Gewerbesteuer, Vorauszahlung sont en tête', () => {
    const [rechner, ...cats] = navCategories('de');
    expect(cats.flatMap((c) => c.links)).toHaveLength(PAGES.length);
    expect(rechner.label).toBe('Rechner');
    expect(rechner.links.map((l) => l.label).slice(1)).toEqual(['Gewerbesteuer', 'Vorauszahlung']);
    expect(rechner.links[1].href).toMatch(/#gewerbesteuer$/);
    expect(navDirect('de')).toEqual([]);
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

describe('portage factory 2026-11-26', () => {
  it('Tätigkeit : aucun bouton coché d’avance, mention d’exemple posée par Shell, sources repliées', () => {
    const h = renderToStaticMarkup(createElement(AbgabenRechner, { lang: 'de', id: 'abgaben' }));
    expect(h).not.toContain('aria-checked="true"');
    expect(h).toContain('data-exemple');
    expect(h).toContain('Noch nichts gewählt');
    expect(h.split('data-sources')[0]).not.toMatch(/§\s*\d/);
  });
});
