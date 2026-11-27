/**
 * Abgabenrechner der Startseite: aus dem Jahresgewinn Einkommensteuer, Soli, Kirchensteuer, Gewerbesteuer (nach
 * Anrechnung), Kranken-, Pflege- und Rentenversicherung, und was im Monat bleibt. Alles aus lib/engine/abgaben.ts.
 * Erster Rendering-Durchlauf = Vorgabewerte (Hydration §17.5), danach Werte aus der URL (Link teilen).
 */
import { useEffect, useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note } from './kit';
import { abgaben, vorauszahlung, rvPflicht, J, type Kranken, type Rente, type RvModus } from '../../lib/engine';
import type { AbgabenEingabe } from '../../lib/engine/abgaben';
import { formatMoney, formatPercent } from '../../lib/format';
import { readParams, updateURL, num, str } from '../../lib/url-state';
import { P, type Jahr } from '../../lib/engine/params';

type L = 'de' | 'en';
const T = <A,>(l: L, de: A, en: A) => (l === 'en' ? en : de);
/** Freie Berufe nach § 18 EStG: Krankengymnasten (Physiotherapeuten) und Hebammen (Katalog bzw. ähnlicher Beruf), unterrichtende Tätigkeit. */
export const FREI = ['freiberuf', 'heil', 'lehre'];
/** Rentenpflicht nach § 2 Satz 1 SGB VI: Nr. 8 Handwerksrolle, Nr. 3 Hebammen, Nr. 2 Pflegepersonen (Physiotherapie), Nr. 1 Lehrer, Trainer, Coaches. */
export const RV_PFLICHT = ['handwerk', 'heil', 'lehre'];
const TAETIGKEITEN: Array<[string, string, string]> = [
  ['gewerbe', 'Gewerbe: Handel, Agentur, Beratung, Online', 'Trade: retail, agency, consulting, online'],
  ['handwerk', 'Handwerk mit Eintrag in der Handwerksrolle (Elektriker, Installateur, Friseur …)', 'Craft on the trades register (electrician, plumber, hairdresser …)'],
  ['freiberuf', 'Freier Beruf: IT, Design, Text, Ingenieur, Übersetzer', 'Profession: IT, design, writing, engineering, translation'],
  ['heil', 'Hebamme, Physiotherapie', 'Midwife, physiotherapy'],
  ['lehre', 'Lehrer, Dozent, Trainer, Coach (Kurse, Seminare)', 'Teacher, lecturer, trainer, coach (courses, seminars)'],
];
/**
 * Tour 22 : compare les trois tarifs du choix « Beitrag » (§ 165 Abs. 1 SGB VI lu le 27/11 : Satz 2 = halber Regelbeitrag
 * bis zum Ablauf von drei Kalenderjahren nach dem Jahr der Aufnahme ; Satz 1 Nr. 1 + Satz 3 = Arbeitseinkommen nach dem
 * letzten Einkommensteuerbescheid). Si « Nach Gewinn » est sous le demi-tarif, rien de lu ne dit qu'un fondateur peut le
 * prendre à la place : renvoi à la DRV. Vide si le Gewinn rend versicherungsfrei.
 */
export function rvGuenstigsterText(gewinn: number, jahr: Jahr, l: L): string {
  const m = (modus: RvModus) => rvPflicht(gewinn / 12, modus, jahr);
  if (m('regel').frei) return '';
  const e = (x: number) => formatMoney(x, 0, l);
  const H = e(m('halb').beitrag), R = e(m('regel').beitrag), E = e(m('einkommen').beitrag);
  if (m('einkommen').beitrag < m('halb').beitrag) return T(l,
    `Am günstigsten für Ihren Gewinn: „Nach Gewinn“ mit ${E} im Monat, nur mit Steuerbescheid. Im Gründungsjahr und 3 Jahre danach gilt sonst der halbe Regelbeitrag (${H}); ob „Nach Gewinn“ schon dann geht, sagt Ihnen die Deutsche Rentenversicherung.`,
    `Cheapest for your profit: income-based, ${E} a month, only with a tax assessment. In the start year and the 3 years after, the half rate (${H}) applies otherwise; ask the pension fund whether income-based is possible then.`);
  const danach = m('einkommen').beitrag < m('regel').beitrag
    ? T(l, `„Nach Gewinn“ mit ${E} (mit Steuerbescheid), weniger als der Regelbeitrag (${R})`, `income-based, ${E} (with a tax assessment), less than the standard rate (${R})`)
    : T(l, `der Regelbeitrag mit ${R} (ohne Nachweis); „Nach Gewinn“ wäre ${E}`, `the standard rate, ${R} (no proof needed); income-based would be ${E}`);
  return T(l, `Am günstigsten für Ihren Gewinn: der halbe Regelbeitrag mit ${H} im Monat, im Gründungsjahr und 3 Jahre danach. Danach: ${danach}.`,
    `Cheapest for your profit: the half rate, ${H} a month, in the start year and the 3 years after. After that: ${danach}.`);
}
/** Hebesätze der zehn größten Städte, Stand 01.07.2026 (DIHK-Hebesatzumfrage 2026, gelesen am 26.11.2026). */
const HEBESATZ: Array<[string, number]> = [['Berlin', 410], ['Hamburg', 470], ['München', 490], ['Köln', 475], ['Frankfurt', 460], ['Stuttgart', 430], ['Düsseldorf', 440], ['Leipzig', 460], ['Dortmund', 485], ['Essen', 479]];
// Un seul personnage d'exemple (params.exemple) ; Tätigkeit vide : aucun bouton coché d'avance, calcul « Gewerbe » en attendant.
const D = { gewinn: P.exemple.valeurs.gewinn, art: '', hebesatz: P.exemple.valeurs.hebesatz, kranken: 'gkv', kg: '0', zusatz: 2.9, kinder: 0, pkv: 650, rente: 'keine', rvf: 0, split: '0', kirche: '0', jahr: '2026' };

export default function AbgabenRechner({ lang = 'de', id = 'rechner' }: { lang?: L; id?: string }) {
  const l = lang;
  const [s, setS] = useState(D);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [per, setPer] = useState('monat');
  useEffect(() => {
    const u = readParams(window.location.search);
    if ([...u.keys()].length === 0) return;
    setS({ gewinn: num(u, 'g', D.gewinn), art: str(u, 'a', D.art), hebesatz: num(u, 'h', D.hebesatz), kranken: str(u, 'k', D.kranken), kg: str(u, 'kg', D.kg), zusatz: num(u, 'z', D.zusatz), kinder: num(u, 'c', D.kinder), pkv: num(u, 'p', D.pkv), rente: str(u, 'r', D.rente), rvf: num(u, 'rf', D.rvf), split: str(u, 's', D.split), kirche: str(u, 'ki', D.kirche), jahr: str(u, 'j', D.jahr) });
    setTouched({ gewinn: true });
  }, []);
  const set = <K extends keyof typeof D>(k: K) => (v: (typeof D)[K]) => { setS((o) => ({ ...o, [k]: v })); setTouched((o) => ({ ...o, [k]: true })); };
  useEffect(() => { updateURL({ g: s.gewinn, a: s.art, h: s.hebesatz, k: s.kranken, kg: s.kg, z: s.zusatz, c: s.kinder, p: s.pkv, r: s.rente, rf: s.rvf, s: s.split, ki: s.kirche, j: s.jahr }); }, [s]);

  const jahr: Jahr = s.jahr === '2027' ? 2027 : 2026;
  // Tätigkeit → Steuer (Freier Beruf ohne Gewerbesteuer, § 18 EStG) und Rentenpflicht (§ 2 Satz 1 SGB VI).
  const frei = FREI.includes(s.art);
  const eingabe: AbgabenEingabe = {
    gewinn: s.gewinn, jahr, taetigkeit: frei ? 'freiberuf' : 'gewerbe', hebesatz: s.hebesatz, splitting: s.split === '1',
    kirche: s.kirche === '8' ? 0.08 : s.kirche === '9' ? 0.09 : 0, kranken: (s.kranken === 'andere' ? 'pkv' : s.kranken) as Kranken, krankengeld: s.kg === '1', zusatz: s.zusatz / 100,
    kinder: s.kinder, pkvMonat: s.kranken === 'andere' ? 0 : s.pkv, rente: s.rente as Rente, rvFreiwilligMonat: s.rvf,
  };
  const a = useMemo(() => abgaben(eingabe), [s, jahr]);
  const vz = vorauszahlung(a.est + a.soli + a.kist, jahr);
  const mitRv = useMemo(() => abgaben({ ...eingabe, rente: 'regel' as Rente, rvFreiwilligMonat: 0 }), [s, jahr]);
  const rvPflicht = mitRv.rv;
  const rvMonat = (rente: Rente) => abgaben({ ...eingabe, rente, rvFreiwilligMonat: 0 }).rv / 12;
  const e = (x: number, d = 0) => formatMoney(x, d, l);
  const hinweis: Record<string, string> = {
    kvMindest: T(l, `Gewinn unter der Mindestbemessung: die Kasse rechnet mit ${e(J(jahr).kv.mindest_monat, 2)} im Monat.`, `Profit below the minimum base: the fund assumes ${e(J(jahr).kv.mindest_monat, 2)} a month.`),
    kvHoechst: T(l, 'Gewinn über der Beitragsbemessungsgrenze: Höchstbeitrag.', 'Profit above the contribution ceiling: maximum contribution.'),
    kskGering: T(l, 'Unter der Geringfügigkeitsgrenze der KSK: in der Regel keine Versicherung über die KSK.', 'Below the KSK marginal limit: usually no cover via the KSK.'),
    rvFrei: T(l, 'Gewinn bis zur Geringfügigkeitsgrenze: keine Rentenbeiträge.', 'Profit up to the marginal-earnings limit: no pension contributions.'),
  };
  const opt = (v: string, de: string, en: string) => ({ value: v, label: T(l, de, en) });

  const form = (
    <>
      <NumberField id={`${id}-g`} label={T(l, 'Gewinn im Jahr (Einnahmen minus Betriebsausgaben)', 'Profit per year (income minus business expenses)')} value={s.gewinn} onChange={set('gewinn')} unit="€" max={5_000_000} help={T(l, 'Einnahmen minus Ausgaben im Jahr, nicht der Umsatz. Erst ein paar Monate dabei? Gewinn bisher ÷ Monate × 12.', 'Income minus expenses for the year, not turnover. Only a few months in? Profit so far ÷ months × 12.')} />
      {/* Tätigkeit en liste visible (tour 18 : personne n'ouvrait la liste déroulante, et le métier décide de la Rente). */}
      <div role="radiogroup" aria-labelledby={`${id}-a-label`}>
        <span id={`${id}-a-label`} className="mb-1 block text-sm font-medium text-navy-700">{T(l, 'Was machen Sie? (bestimmt Rente und Gewerbesteuer)', 'What do you do? (decides pension and trade tax)')}</span>
        <div className="grid gap-1.5">
          {TAETIGKEITEN.map(([v, de, en]) => (
            <button key={v} type="button" role="radio" aria-checked={s.art === v} data-art={v} onClick={() => setS((o) => ({ ...o, art: v, rente: RV_PFLICHT.includes(v) ? 'halb' : 'keine' }))} /* choisir le métier ne retire pas la mention d'exemple (le Gewinn reste l'exemple) */
              className={`min-h-12 rounded-lg border px-3 py-2 text-left text-sm leading-snug ${s.art === v ? 'border-accent-600 bg-accent-600 font-semibold text-white' : 'border-navy-300 bg-white text-navy-900 hover:border-accent-500'}`}>{s.art === v ? '✓ ' : ''}{T(l, de, en)}</button>
          ))}
        </div>
      </div>
      <p className="-mt-2 text-xs text-navy-700">{RV_PFLICHT.includes(s.art) ? T(l, `Rentenversicherung ist für Sie Pflicht und schon eingerechnet${s.art === 'handwerk' ? ' (nach 18 Pflichtjahren befreibar)' : s.art === 'heil' ? ' (Physiotherapie: solange Sie keine versicherungspflichtigen Angestellten haben)' : ', solange Sie keine versicherungspflichtigen Angestellten haben'}. ${s.art === 'handwerk' ? 'Gewerbesteuer fällt an.' : 'Keine Gewerbesteuer: Freier Beruf.'}${s.art === 'lehre' ? ' Reines Beratungs-Coaching ohne Unterricht ist oft Gewerbe.' : ''}`, `Pension insurance is compulsory for you and already included${s.art === 'handwerk' ? '' : ', as long as you have no employees subject to insurance'}.`) : s.art === '' ? T(l, 'Noch nichts gewählt: gerechnet wie Gewerbe, ohne Rentenpflicht.', 'Nothing chosen yet: calculated as a trade, without compulsory pension.') : s.art === 'freiberuf' ? T(l, 'Keine Gewerbesteuer. Rente meist keine Pflicht.', 'No trade tax. Pension usually not compulsory.') : T(l, 'Gewerbesteuer fällt an. Rente meist keine Pflicht.', 'Trade tax applies. Pension usually not compulsory.')} <a href={l === 'de' ? '/de/freiberufler-steuern/' : '/en/freelancer-taxes-germany/'} className="underline">{T(l, 'Gewerbe oder Freier Beruf?', 'Trade or profession?')}</a></p>
      {s.kranken !== 'ksk' && <Toggle id={`${id}-rp`} label={T(l, 'Pflicht in der Rentenversicherung?', 'Compulsory pension insurance?')} value={['keine', 'freiwillig'].includes(s.rente) ? '0' : '1'} onChange={(v) => set('rente')(v === '1' ? 'halb' : 'keine')} options={[opt('1', 'Ja', 'Yes'), opt('0', 'Nein', 'No')]} />}
      {s.kranken !== 'ksk' && !RV_PFLICHT.includes(s.art) && <p className="-mt-2 text-xs text-navy-700">{T(l, 'Ja, wenn Sie ohne eigene Angestellte auf Dauer fast nur für einen Kunden arbeiten (rund fünf Sechstel Ihrer Einnahmen). Künstler und Publizisten: bei der Krankenversicherung „Künstlersozialkasse“ wählen.', 'Yes too if, without staff, you work almost only for one client (about five sixths of your income). Artists and journalists: choose “KSK” for health insurance.')}</p>}
      {s.kranken !== 'ksk' && !['keine', 'freiwillig'].includes(s.rente) && <SelectField id={`${id}-r`} label={T(l, 'Beitrag', 'Contribution')} value={s.rente} onChange={set('rente')} options={[opt('halb', `Halber Regelbeitrag: ${e(rvMonat('halb'))} (Gründungsjahr und 3 Jahre danach)`, `Half: ${e(rvMonat('halb'))} (start year and 3 years after)`), opt('regel', `Regelbeitrag: ${e(rvMonat('regel'))} (danach)`, `Standard: ${e(rvMonat('regel'))} (after that)`), opt('einkommen', `Nach Gewinn: ${e(rvMonat('einkommen'))} (auf Antrag, mit Steuerbescheid)`, `Income-based: ${e(rvMonat('einkommen'))} (on request, with tax assessment)`)]} />}
      {s.kranken !== 'ksk' && !['keine', 'freiwillig'].includes(s.rente) && rvGuenstigsterText(s.gewinn, jahr, l) && <p data-rv-guenstigster className="-mt-2 text-sm text-navy-900">{rvGuenstigsterText(s.gewinn, jahr, l)}</p>}
      {/* Meldung lisible (tour 21) ; Handwerker : gemeldet von der Handwerkskammer (DRV « Selbstständige », lu le 27/11). */}
      {s.kranken !== 'ksk' && !['keine', 'freiwillig'].includes(s.rente) && <p data-rv-meldung className="text-sm font-medium text-navy-900">{s.art === 'handwerk' ? T(l, 'Anmeldung: Ihre Handwerkskammer meldet Sie bei der Deutschen Rentenversicherung.', 'Registration: your chamber of crafts reports you to the pension fund.') : T(l, 'Anmeldung: Melden Sie sich innerhalb von drei Monaten nach dem Start bei der Deutschen Rentenversicherung.', 'Registration: register with the pension fund within three months of starting.')}</p>}
      {s.kranken !== 'ksk' && s.rente === 'keine' && RV_PFLICHT.includes(s.art) && <p data-alerte role="note" className="mt-3 border-l-4 border-amber-500 pl-2 text-sm font-semibold text-navy-900">{T(l, `Ohne Rente gerechnet, obwohl sie für Ihre Tätigkeit meist Pflicht ist (etwa ${e(rvPflicht / 12)} im Monat).`, `Calculated without pension, although it is usually compulsory for your activity (about ${e(rvPflicht / 12)} a month).`)} <a href={l === 'de' ? '/de/rentenversicherung-selbststaendige/' : '/en/pension-insurance-self-employed/'} className="underline">{T(l, 'Pflicht prüfen', 'Check')}</a></p>}
      {s.kranken !== 'ksk' && s.rente === 'freiwillig' && <NumberField id={`${id}-rf`} label={T(l, 'Freiwilliger Beitrag im Monat', 'Voluntary contribution per month')} value={s.rvf} onChange={set('rvf')} unit="€" max={3000} />}
      {!frei && <NumberField id={`${id}-h`} label={T(l, 'Gewerbe und Handwerk: Gewerbesteuer-Satz Ihrer Stadt (Hebesatz)', 'Trade and crafts: your town’s trade tax multiplier (Hebesatz)')} value={s.hebesatz} onChange={set('hebesatz')} unit="%" max={1000} help={<>{T(l, 'Antippen für Ihre Stadt: ', 'Tap your city: ')}{HEBESATZ.map(([stadt, h], n) => <span key={stadt}>{n > 0 && ' · '}<button type="button" data-hebesatz className="underline" onClick={() => set('hebesatz')(h)}>{stadt} {h}</button></span>)}. {T(l, 'Andere Städte: ', 'Other towns: ')}<a href="https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/gewerbesteuer-hebesaetze" rel="nofollow noopener" target="_blank" className="underline">{T(l, 'Liste aller Städte ab 20.000 Einwohnern (DIHK, Stand 1. Juli 2026)', 'list of all towns over 20,000 people (DIHK, 1 July 2026)')}</a>{T(l, ', oder Ihr Gewerbesteuerbescheid.', ', or your trade tax notice.')}</>} />}
      <SelectField id={`${id}-k`} label={T(l, 'Krankenversicherung: gesetzlich, über die Künstlersozialkasse (KSK) oder privat', 'Health insurance: statutory, via the artists’ fund (KSK) or private')} value={s.kranken} onChange={set('kranken')} options={[opt('gkv', 'Gesetzlich, auch freiwillig (Beitrag ganz selbst)', 'Statutory (you pay it all)'), opt('ksk', 'Über die Künstlersozialkasse (etwa halber Beitrag)', 'Artists’ fund KSK (about half)'), opt('pkv', 'Privat', 'Private'), opt('andere', 'Schon anders versichert', 'Already insured otherwise')]} />
      <p className="-mt-2 text-xs text-navy-700">{T(l, 'Privat versichert? „Privat“ wählen und Monatsbeitrag eintragen. Journalisten, Autoren, Designer, literarische Übersetzer: meist über die KSK (etwa halber Kranken- und Pflegebeitrag, rückwirkend nichts). Über Job, Ehe oder Rente versichert: „Schon anders versichert“.', 'Privately insured? Choose “private” and enter your premium. Journalists, authors, designers: usually via the KSK (about half). Covered through a job, spouse or pension: “already insured otherwise”.')} <a href={l === 'de' ? '/de/kuenstlersozialkasse/' : '/en/artists-social-insurance-ksk/'} className="underline">{T(l, 'Gehöre ich in die KSK?', 'Do I belong in the KSK?')}</a></p>
      {s.kranken === 'pkv' && <NumberField id={`${id}-p`} label={T(l, 'Ihr Monatsbeitrag zur privaten Kranken- und Pflegeversicherung (ohne Partner und Kinder)', 'Private premium per month (basic cover)')} value={s.pkv} onChange={set('pkv')} unit="€" max={5000} />}
      {s.kranken !== 'pkv' && s.kranken !== 'andere' && <NumberField id={`${id}-z`} label={T(l, 'Zusatzbeitrag Ihrer Krankenkasse', 'Your health fund’s additional rate')} value={s.zusatz} onChange={set('zusatz')} unit="%" max={6} decimals={2} help={T(l, 'Steht auf der Website Ihrer Kasse. Wenn Sie es nicht wissen: Wert lassen.', 'On your fund’s website. If unsure, leave it.')} />}
      {s.kranken === 'gkv' && <Toggle id={`${id}-kg`} label={T(l, 'Mit Krankengeld (Geld von der Kasse, wenn Sie länger als 6 Wochen krank sind)?', 'With sick pay (money from the fund if you are ill for more than 6 weeks)?')} value={s.kg} onChange={set('kg')} options={[opt('0', 'Nein', 'No'), opt('1', 'Ja', 'Yes')]} />}
      <details className="rounded-lg border border-navy-200 px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium text-navy-700">{T(l, 'Verheiratet, Kinder, Kirchensteuer? Hier eintragen ›', 'Married, children, church tax? Enter here ›')}<span className="block text-xs font-normal text-navy-700">{T(l, `Kinder: ${s.kinder} · Splitting: ${s.split === '1' ? 'ja' : 'nein'} · Kirchensteuer: ${s.kirche === '0' ? 'nein' : s.kirche + ' %'} · ${s.jahr}`, `Children: ${s.kinder} · Joint filing: ${s.split === '1' ? 'yes' : 'no'} · Church tax: ${s.kirche === '0' ? 'no' : s.kirche + '%'} · ${s.jahr}`)}</span></summary>
        <div className="mt-3 space-y-3">
          <NumberField id={`${id}-c`} label={T(l, 'Kinder (senkt nur den Pflegebeitrag; Kindergeld oder Freibetrag prüft das Finanzamt)', 'Children (for long-term care)')} value={s.kinder} onChange={set('kinder')} max={10} />
          <Toggle id={`${id}-s`} label={T(l, 'Verheiratet, Partner ohne eigenes Einkommen (Splitting)', 'Married, partner without income (joint filing)')} value={s.split} onChange={set('split')} options={[opt('0', 'Nein', 'No'), opt('1', 'Ja', 'Yes')]} />
          <SelectField id={`${id}-ki`} label={T(l, 'Kirchensteuer', 'Church tax')} value={s.kirche} onChange={set('kirche')} options={[opt('0', 'Keine', 'None'), opt('9', '9 % (die meisten Länder)', '9% (most states)'), opt('8', '8 % (Bayern, Baden-Württemberg)', '8% (Bavaria, Baden-Württemberg)')]} />
          <Toggle id={`${id}-j`} label={T(l, 'Jahr', 'Year')} value={s.jahr} onChange={set('jahr')} options={[opt('2026', '2026', '2026'), opt('2027', '2027', '2027')]} />
        </div>
      </details>
    </>
  );

  // Eine Periode auf einmal (testeurs du tour 17 : « mélange mois, trimestre et année ») : Monat oder Jahr.
  const m = per === 'monat';
  const p = (x: number) => e(m ? x / 12 : x);
  const ohneRv = a.rv === 0 && s.kranken !== 'ksk';
  const fa = a.est + a.soli + a.kist > 0;
  const rows: Array<[string, string] | [string, string, boolean]> = [
    [T(l, 'Gewinn', 'Profit'), p(a.gewinn)],
    [a.est === 0 && a.gewstAnrechnung > 0 ? T(l, 'Einkommensteuer ans Finanzamt (0 €, weil die Gewerbesteuer angerechnet wird)', 'Income tax (€0: trade tax is credited against it)') : T(l, 'Einkommensteuer ans Finanzamt', 'Income tax (tax office)'), p(a.est)],
    ...(a.soli > 0 ? [[T(l, 'Solidaritätszuschlag', 'Solidarity surcharge'), p(a.soli)] as [string, string]] : []),
    ...(a.kist > 0 ? [[T(l, 'Kirchensteuer', 'Church tax'), p(a.kist)] as [string, string]] : []),
    ...(a.gewst > 0 ? [[T(l, 'Gewerbesteuer an die Stadt', 'Trade tax (town)'), p(a.gewst)] as [string, string]] : frei ? [[T(l, 'Gewerbesteuer', 'Trade tax'), T(l, '0 € (Freier Beruf)', '€0 (profession)')] as [string, string]] : []),
    [s.kranken === 'ksk' ? T(l, 'Künstlersozialkasse (Kranken, Pflege, Rente)', 'Artists’ fund (health, care, pension)') : T(l, 'Kranken- und Pflegeversicherung', 'Health and care insurance'), p(s.kranken === 'ksk' ? a.kv + a.pv + a.rv : a.kv + a.pv)],
    ...(s.kranken === 'ksk' ? [] : [[T(l, 'Rentenversicherung', 'Pension insurance'), ohneRv ? T(l, '0 € (keine Pflicht)', '€0 (not compulsory)') : p(a.rv)] as [string, string]]),
    [T(l, 'Abgaben zusammen', 'Total charges'), `${p(a.summe)} (${formatPercent(a.quote, 0, l)})`, true],
  ];
  const result = (
    <>
      <Toggle id={`${id}-per`} label={T(l, 'Anzeigen', 'Show')} value={per} onChange={setPer} options={[{ value: 'monat', label: T(l, 'im Monat', 'per month') }, { value: 'jahr', label: T(l, 'im Jahr', 'per year') }]} />
      <div className="mt-3"><Head label={T(l, m ? 'Bleibt Ihnen im Monat' : 'Bleibt Ihnen im Jahr', m ? 'Left for you per month' : 'Left for you per year')} value={p(a.netto)} /></div>
      <Rows rows={rows} />
      <p data-alerte className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-navy-900">{T(l, `Zurücklegen ${m ? 'im Monat' : 'im Jahr'}: ${p(a.steuern)} ${fa && a.gewst > 0 ? 'für Finanzamt und Stadt' : a.gewst > 0 ? 'Gewerbesteuer für die Stadt' : 'für das Finanzamt'}. ${s.kranken === 'ksk' ? 'Ihren Anteil bucht die Künstlersozialkasse ab.' : `Kranken- und Pflegebeiträge bucht die Versicherung ab${a.rv > 0 ? ', Rentenbeiträge die Deutsche Rentenversicherung, sobald Sie dort angemeldet sind' : ''}.`}`, `Set aside ${m ? 'per month' : 'per year'}: ${p(a.steuern)} ${fa && a.gewst > 0 ? 'for the tax office and town' : a.gewst > 0 ? 'trade tax for the town' : 'for the tax office'}. ${s.kranken === 'ksk' ? 'The artists’ fund debits your share.' : `Health and care insurers debit their contributions${a.rv > 0 ? ', the pension fund once you have registered' : ''}.`}`)}</p>
      <p className="mt-2 text-sm text-navy-700">{T(l, `Umsatzsteuer: ${s.art === 'heil' ? 'keine auf Heilbehandlungen; auf Wellness und Verkauf schon.' : s.art === 'lehre' ? 'keine für Unterricht an Schulen, Hochschulen oder Bildungseinrichtungen mit Bescheinigung der Landesbehörde (fragen Sie dort nach) und für Schul- oder Hochschulunterricht als Privatlehrer. Coaching und eigene Seminare: meist 19 % auf die Rechnung.' : 'schlagen Sie auf Ihre Rechnungen auf und geben sie ans Finanzamt weiter. Endpreise für Privatkunden (etwa im Salon) enthalten sie schon: Gewinn ohne die Umsatzsteuer eintragen.'} Sie ist in diesen Beträgen nicht enthalten. Als Kleinunternehmer: keine. Nicht eingerechnet: Beiträge an IHK oder Handwerkskammer und an die Berufsgenossenschaft.`, 'VAT goes on top of your invoices and is passed on to the tax office; prices to consumers already include it, so enter your profit without VAT. It is not in these figures. None for small businesses. Not included: chamber fees (IHK, Handwerkskammer) and the statutory accident insurer (Berufsgenossenschaft).')}</p>
      {ohneRv && <p className="mt-2 text-sm text-navy-700">{T(l, `Falls doch rentenpflichtig: ${p(rvPflicht)} Rente mehr, Steuer dafür ${p(rvPflicht - (mitRv.summe - a.summe))} weniger.`, `If pension is compulsory after all: ${p(rvPflicht)} more pension, ${p(rvPflicht - (mitRv.summe - a.summe))} less tax.`)}</p>}
      <details data-details className="mt-3 border-t border-navy-200 pt-2 text-sm">
        <summary className="cursor-pointer font-medium text-accent-700">{T(l, 'Details: Vorauszahlungen, Termine, Umsatzsteuer', 'Details: prepayments, dates, VAT')}</summary>
        <Rows rows={[
          [T(l, 'Vorauszahlung Einkommensteuer je Quartal (10. März, Juni, September, Dezember)', 'Income tax prepayment per quarter (10 March, June, September, December)'), vz.festgesetzt ? e(vz.quartal) : T(l, 'keine', 'none')],
          ...(a.gewst > 0 ? [[T(l, 'Vorauszahlung Gewerbesteuer je Quartal (15. Februar, Mai, August, November)', 'Trade tax prepayment per quarter (15 Feb, May, Aug, Nov)'), e(a.gewst / 4)] as [string, string]] : []),
          ...(a.gewst > 0 ? [[T(l, 'Mehrkosten der Gewerbesteuer im Jahr (der Rest wird auf die Einkommensteuer angerechnet)', 'Net cost of trade tax per year (the rest is credited against income tax)'), e(Math.max(0, a.gewst - a.gewstAnrechnung))] as [string, string]] : []),
          [T(l, 'Einkommensteuer auf jeden zusätzlichen Euro', 'Income tax on each extra euro'), T(l, `${Math.round(a.grenzsatz * 100)} Cent`, `${Math.round(a.grenzsatz * 100)} cents`)],
        ]} />
        <Note>{T(l, `Im zweiten Jahr kommen mit dem ersten Steuerbescheid oft Nachzahlung und Vorauszahlungen gleichzeitig: hier etwa ${e(a.steuern)} für ein volles erstes Jahr, plus die Vorauszahlungen oben. Deshalb von Anfang an monatlich zurücklegen.`, `In year two the first assessment often brings a back payment and prepayments at once: here about ${e(a.steuern)} for a full first year, plus the prepayments above. Set money aside monthly from the start.`)}</Note>
        <Note>{T(l, 'Umsatzsteuer: 19 % auf jede Nettorechnung (7 % etwa bei Nutzungsrechten an Texten), minus Vorsteuer aus Ihren Einkäufen. Keine bei Kleinunternehmern und bei Heilbehandlungen von Ärzten, Hebammen, Physiotherapeuten, Heilpraktikern.', 'VAT: 19% on each net invoice, minus input VAT. None for small businesses or for medical treatment.')} <a href={l === 'de' ? '/de/kleinunternehmerregelung/' : '/en/small-business-vat-exemption/'} className="underline">{T(l, 'Bin ich Kleinunternehmer?', 'Do I qualify as a small business?')}</a></Note>
        {a.hinweise.map((h) => <Note key={h}>{hinweis[h]}</Note>)}
        <Note>{T(l, `Nur ein kleiner Nebenverdienst, etwa neben der Rente? Einkommensteuer fällt erst an, wenn alle Einkünfte zusammen über ${e(J(jahr).est.gfb)} im Jahr liegen.`, `Only a small side income? Income tax starts only once all income together exceeds ${e(J(jahr).est.gfb)} a year.`)} <a href={l === 'de' ? '/de/steuererklaerung-selbststaendige/' : '/en/tax-return-self-employed/'} className="underline">{T(l, 'Muss ich eine Erklärung abgeben?', 'Do I have to file a return?')}</a></Note>
      </details>
      <details data-sources className="mt-2 text-xs">
        <summary className="cursor-pointer font-medium text-accent-700">{T(l, 'Rechtsgrundlagen', 'Legal basis')}</summary>
        <p className="mt-1 text-navy-700">{T(l, 'Anrechnung der Gewerbesteuer: § 35 EStG. Heilbehandlungen: § 4 Nr. 14 UStG. Unterricht: § 4 Nr. 21 UStG. Rentenpflicht: § 2 SGB VI. Freie Berufe: § 18 EStG.', 'Trade tax credit: s. 35 EStG. Medical treatment: s. 4 no. 14 UStG. Teaching: s. 4 no. 21 UStG. Compulsory pension: s. 2 SGB VI. Liberal professions: s. 18 EStG.')}</p>
      </details>
    </>
  );
  return <Shell id={id} form={form} result={result} lang={l} exemple={{ touched, suppose: P.exemple.description[l] }} />;
}
