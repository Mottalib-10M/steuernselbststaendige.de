import { route, type Locale } from './routes';
import { pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { home: 'Abgabenrechner', method: 'Methode und Quellen', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { home: 'Tax and contributions calculator', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu par situation (trame 2026-11-25, §17.9) : ≤ 7 entrées de premier niveau, ≤ 7 liens par rubrique, une ligne `sub`.
const SITUATIONS: Array<{ de: [string, string]; en: [string, string]; ids: string[] }> = [
  { de: ['Ich fange an', 'Kleinunternehmer, Freier Beruf, erste Rechnung'], en: ['Getting started', 'Small business, profession, first invoice'], ids: ['kleinunternehmerregelung', 'freiberufler', 'rechnung-kleinunternehmer', 'umsatzsteuer-id', 'scheinselbststaendigkeit'] },
  { de: ['Umsatzsteuer', 'Voranmeldung, Vorsteuer, Kunden im Ausland'], en: ['VAT', 'Returns, input VAT, foreign clients'], ids: ['umsatzsteuervoranmeldung', 'umsatzsteuererklaerung', 'vorsteuerabzug', 'ist-versteuerung', 'reverse-charge'] },
  { de: ['Steuern und Kosten', 'Steuererklärung, Gewinn, Abschreibung, Auto'], en: ['Tax return and costs', 'Profit, depreciation, car'], ids: ['steuererklaerung', 'einnahmenueberschussrechnung', 'gwg', 'afa-tabelle', 'iab', 'fahrtenbuch'] },
  { de: ['Versicherung', 'Rente, Krankenkasse, KSK'], en: ['Insurance', 'Pension, health, artists’ fund'], ids: ['rentenversicherung', 'kuenstlersozialkasse'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
// « Rechner » en tête, avec Gewerbesteuer et Vorauszahlung (demandés par les testeurs, tours 15 à 17) : ancres de
// l'accueil. Une rubrique et non trois liens directs : l'en-tête allemand débordait à 1440 px (check-contraste).
const rechner = (lang: Locale): NavCategory & { sub: string } => {
  const h = route('home', lang), de = lang === 'de';
  return { label: de ? 'Rechner' : 'Calculator', sub: de ? 'Was bleibt, Gewerbesteuer, Vorauszahlung' : 'What is left, trade tax, prepayments', links: [
    { href: h, label: de ? 'Was vom Gewinn bleibt (Abgabenrechner)' : 'What is left of your profit' },
    { href: `${h}#gewerbesteuer`, label: de ? 'Gewerbesteuer' : 'Trade tax' },
    { href: `${h}#vorauszahlung`, label: de ? 'Vorauszahlung' : 'Prepayments' },
  ] };
};
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => [rechner(lang), ...SITUATIONS.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: c.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) }))];
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Pas de choix d'État ou de pays : un seul pays (trame : `navChoix` facultatif). */
export const navChoix = undefined;
