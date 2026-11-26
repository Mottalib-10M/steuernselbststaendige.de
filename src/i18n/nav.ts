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
  { de: ['Steuererklärung und Kosten', 'Gewinn, Abschreibung, Auto'], en: ['Tax return and costs', 'Profit, depreciation, car'], ids: ['steuererklaerung', 'einnahmenueberschussrechnung', 'gwg', 'afa-tabelle', 'iab', 'fahrtenbuch'] },
  { de: ['Versicherung', 'Rente, Krankenkasse, KSK'], en: ['Insurance', 'Pension, health, artists’ fund'], ids: ['rentenversicherung', 'kuenstlersozialkasse'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIONS.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: c.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) }));
// Rechner, Gewerbesteuer, Vorauszahlung : demandés par les testeurs (tours 15 à 17) ; ancres du texte de l'accueil.
export const navDirect = (lang: Locale): NavLink[] => [
  { href: route('home', lang), label: lang === 'de' ? 'Rechner' : 'Calculator' },
  { href: `${route('home', lang)}#gewerbesteuer`, label: lang === 'de' ? 'Gewerbesteuer' : 'Trade tax' },
  { href: `${route('home', lang)}#vorauszahlung`, label: lang === 'de' ? 'Vorauszahlung' : 'Prepayments' },
];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
