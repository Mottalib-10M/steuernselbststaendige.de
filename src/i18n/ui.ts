import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Seiten und Rechner', sourcesTitle: 'Quellen', writtenBy: 'Geschrieben von',
  asOf: 'Werte für', lastUpdated: 'Werte geprüft am', footerValidated: 'Quellen: Gesetzestexte auf gesetze-im-internet.de, Bundesfinanzministerium, Deutsche Rentenversicherung, Künstlersozialkasse, Bundesgesundheitsministerium, auf jeder Seite zitiert', footerBrowser: 'Ohne Konto · keine E-Mail, keine Telefonnummer · Ergebnis sofort · kostenlos',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Kein Steuerberater, keine Behörde, keine Krankenkasse: wir beraten nicht im Einzelfall, verkaufen nichts und erhalten keine Provision. Die Rechner rechnen mit den veröffentlichten Werten 2026 und 2027; verbindlich ist allein der Bescheid des Finanzamts oder der Kasse. Die Ergebnisse sind Schätzungen und stellen keine Steuerberatung dar.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: statutes on gesetze-im-internet.de, the Federal Ministry of Finance, the German pension insurance, the artists’ social insurance fund and the health ministry, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a tax adviser, not an authority, not a health insurer: we give no individual advice, sell nothing and take no commission. The calculators use the published 2026 and 2027 figures; only the notice from the tax office or the fund is binding. Results are estimates and not tax advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
