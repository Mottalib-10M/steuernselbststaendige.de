/**
 * Abgabenrechner der Startseite: aus dem Jahresgewinn Einkommensteuer, Soli, Kirchensteuer, Gewerbesteuer (nach
 * Anrechnung), Kranken-, Pflege- und Rentenversicherung, und was im Monat bleibt. Alles aus lib/engine/abgaben.ts.
 * Erster Rendering-Durchlauf = Vorgabewerte (Hydration §17.5), danach Werte aus der URL (Link teilen).
 */
import { useEffect, useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import Toggle from '../ui/Toggle';
import MentionExemple from './MentionExemple';
import { Shell, Head, Rows, Note } from './kit';
import { abgaben, vorauszahlung, J, type Kranken, type Rente } from '../../lib/engine';
import { formatMoney, formatPercent } from '../../lib/format';
import { readParams, updateURL, num, str } from '../../lib/url-state';

type L = 'de' | 'en';
const T = <A,>(l: L, de: A, en: A) => (l === 'en' ? en : de);
/** Freie Berufe nach § 18 EStG: Krankengymnasten (Physiotherapeuten) und Hebammen (Katalog bzw. ähnlicher Beruf), unterrichtende Tätigkeit. */
export const FREI = ['freiberuf', 'heil', 'lehre'];
/** Rentenpflicht nach § 2 Satz 1 SGB VI: Nr. 8 Handwerksrolle, Nr. 3 Hebammen, Nr. 2 Pflegepersonen (Physiotherapie), Nr. 1 Lehrer, Trainer, Coaches. */
export const RV_PFLICHT = ['handwerk', 'heil', 'lehre'];
/** Hebesätze der zehn größten Städte, Stand 01.07.2026 (DIHK-Hebesatzumfrage 2026, gelesen am 26.11.2026). */
const HEBESATZ: Array<[string, number]> = [['Berlin', 410], ['Hamburg', 470], ['München', 490], ['Köln', 475], ['Frankfurt', 460], ['Stuttgart', 430], ['Düsseldorf', 440], ['Leipzig', 460], ['Dortmund', 485], ['Essen', 479]];
const D = { gewinn: 50000, art: 'gewerbe', hebesatz: 400, kranken: 'gkv', kg: '0', zusatz: 2.9, kinder: 0, pkv: 650, rente: 'keine', rvf: 0, split: '0', kirche: '0', jahr: '2026' };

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

  const jahr = s.jahr === '2027' ? 2027 : 2026;
  // Tätigkeit → Steuer (Freier Beruf ohne Gewerbesteuer, § 18 EStG) und Rentenpflicht (§ 2 Satz 1 SGB VI).
  const frei = FREI.includes(s.art);
  const eingabe = {
    gewinn: s.gewinn, jahr, taetigkeit: frei ? 'freiberuf' : 'gewerbe', hebesatz: s.hebesatz, splitting: s.split === '1',
    kirche: s.kirche === '8' ? 0.08 : s.kirche === '9' ? 0.09 : 0, kranken: (s.kranken === 'andere' ? 'pkv' : s.kranken) as Kranken, krankengeld: s.kg === '1', zusatz: s.zusatz / 100,
    kinder: s.kinder, pkvMonat: s.kranken === 'andere' ? 0 : s.pkv, rente: s.rente as Rente, rvFreiwilligMonat: s.rvf,
  };
  const a = useMemo(() => abgaben(eingabe), [s, jahr]);
  const vz = vorauszahlung(a.est + a.soli + a.kist, jahr);
  const mitRv = useMemo(() => abgaben({ ...eingabe, rente: 'regel' as Rente, rvFreiwilligMonat: 0 }), [s, jahr]);
  const rvPflicht = mitRv.rv;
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
      <SelectField id={`${id}-a`} label={T(l, 'Ihre Tätigkeit', 'Your activity')} value={s.art} onChange={(v) => { set('art')(v); set('rente')(RV_PFLICHT.includes(v) ? 'regel' : 'keine'); }} options={[opt('gewerbe', 'Gewerbe (Handel, Agentur, Beratung, Online)', 'Trade (retail, agency, consulting, online)'), opt('handwerk', 'Handwerk mit Eintrag in der Handwerksrolle', 'Craft on the trades register (Handwerksrolle)'), opt('freiberuf', 'Freier Beruf (IT, Design, Text, Ingenieur, Übersetzer)', 'Profession (IT, design, writing, engineering, translation)'), opt('heil', 'Hebamme, Physiotherapie', 'Midwife, physiotherapy'), opt('lehre', 'Lehrer, Dozent, Trainer, Coach (unterrichtend)', 'Teacher, lecturer, trainer, coach (teaching)')]} />
      <p className="-mt-2 text-xs text-navy-700">{RV_PFLICHT.includes(s.art) ? T(l, `Rentenversicherung ist hier Pflicht (§ 2 SGB VI) und schon eingerechnet${s.art === 'handwerk' ? '; nach 18 Pflichtjahren befreibar' : s.art === 'heil' ? ' (Physiotherapie: nur ohne versicherungspflichtige Angestellte)' : ', außer Sie beschäftigen eine versicherungspflichtige Kraft'}.${s.art === 'lehre' ? ' Reines Beratungs-Coaching ohne Unterricht ist oft Gewerbe.' : ''}`, `Pension insurance is compulsory here (s. 2 SGB VI) and already included${s.art === 'handwerk' ? '' : s.art === 'heil' ? ' (physiotherapy: only without employees subject to insurance)' : ', unless you employ staff subject to insurance'}.`) : T(l, 'Im Zweifel Gewerbe. Rentenpflicht hat hier meist nur, wer fast nur für einen Kunden arbeitet.', 'If in doubt, choose trade.')} <a href={l === 'de' ? '/de/freiberufler-steuern/' : '/en/freelancer-taxes-germany/'} className="underline">{T(l, 'Gewerbe oder Freier Beruf?', 'Trade or profession?')}</a></p>
      {s.kranken !== 'ksk' && <Toggle id={`${id}-rp`} label={T(l, 'Pflicht in der Rentenversicherung?', 'Compulsory pension insurance?')} value={['keine', 'freiwillig'].includes(s.rente) ? '0' : '1'} onChange={(v) => set('rente')(v === '1' ? 'regel' : 'keine')} options={[opt('1', 'Ja', 'Yes'), opt('0', 'Nein', 'No')]} />}
      {s.kranken !== 'ksk' && !RV_PFLICHT.includes(s.art) && <p className="-mt-2 text-xs text-navy-700">{T(l, 'Ja auch, wenn Sie ohne eigene Angestellte auf Dauer fast nur für einen Kunden arbeiten (rund fünf Sechstel Ihrer Einnahmen, § 2 Satz 1 Nr. 9 SGB VI). Künstler und Publizisten: unten „KSK“ wählen.', 'Yes too if, without staff, you work almost only for one client (about five sixths of your income). Artists and journalists: choose “KSK” below.')}</p>}
      {s.kranken !== 'ksk' && !['keine', 'freiwillig'].includes(s.rente) && <SelectField id={`${id}-r`} label={T(l, 'Beitrag', 'Contribution')} value={s.rente} onChange={set('rente')} options={[opt('regel', 'Regelbeitrag (Standard)', 'Standard contribution'), opt('einkommen', 'Nach Gewinn (auf Antrag)', 'Income-based (on request)'), opt('halb', 'Halber Regelbeitrag (Gründungsjahr und 3 Jahre danach)', 'Half (start year and 3 years after)')]} />}
      {s.kranken !== 'ksk' && s.rente === 'keine' && RV_PFLICHT.includes(s.art) && <p data-alerte role="note" className="mt-3 border-l-4 border-amber-500 pl-2 text-sm font-semibold text-navy-900">{T(l, `Ohne Rente gerechnet, obwohl sie für Ihre Tätigkeit meist Pflicht ist (etwa ${e(rvPflicht / 12)} im Monat).`, `Calculated without pension, although it is usually compulsory for your activity (about ${e(rvPflicht / 12)} a month).`)} <a href={l === 'de' ? '/de/rentenversicherung-selbststaendige/' : '/en/pension-insurance-self-employed/'} className="underline">{T(l, 'Pflicht prüfen', 'Check')}</a></p>}
      {s.kranken !== 'ksk' && s.rente === 'freiwillig' && <NumberField id={`${id}-rf`} label={T(l, 'Freiwilliger Beitrag im Monat', 'Voluntary contribution per month')} value={s.rvf} onChange={set('rvf')} unit="€" max={3000} />}
      {!frei && <NumberField id={`${id}-h`} label={T(l, 'Nur bei Gewerbe: Gewerbesteuer-Satz Ihrer Stadt (Hebesatz)', 'Trade only: your town’s trade tax multiplier (Hebesatz)')} value={s.hebesatz} onChange={set('hebesatz')} unit="%" max={1000} help={<>{T(l, 'Antippen für Ihre Stadt: ', 'Tap your city: ')}{HEBESATZ.map(([stadt, h], n) => <span key={stadt}>{n > 0 && ' · '}<button type="button" data-hebesatz className="underline" onClick={() => set('hebesatz')(h)}>{stadt} {h}</button></span>)}. {T(l, 'Andere Städte: ', 'Other towns: ')}<a href="https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/gewerbesteuer-hebesaetze" rel="nofollow noopener" target="_blank" className="underline">{T(l, 'Liste aller Städte ab 20.000 Einwohnern (DIHK, Stand 1. Juli 2026)', 'list of all towns over 20,000 people (DIHK, 1 July 2026)')}</a>{T(l, ', oder Ihr Gewerbesteuerbescheid.', ', or your trade tax notice.')}</>} />}
      <SelectField id={`${id}-k`} label={T(l, 'Krankenversicherung: gesetzlich, über die Künstlersozialkasse (KSK) oder privat', 'Health insurance: statutory, via the artists’ fund (KSK) or private')} value={s.kranken} onChange={set('kranken')} options={[opt('gkv', 'Gesetzlich, auch freiwillig (Beitrag ganz selbst)', 'Statutory (you pay it all)'), opt('ksk', 'Über die Künstlersozialkasse (etwa halber Beitrag)', 'Artists’ fund KSK (about half)'), opt('pkv', 'Privat', 'Private'), opt('andere', 'Schon anders versichert', 'Already insured otherwise')]} />
      <p className="-mt-2 text-xs text-navy-700">{T(l, 'Privat versichert? „Privat“ wählen und Monatsbeitrag eintragen. Journalisten, Autoren, Designer, literarische Übersetzer: meist über die KSK (etwa halber Kranken- und Pflegebeitrag, rückwirkend nichts). Über Job, Ehe oder Rente versichert: „Schon anders versichert“.', 'Privately insured? Choose “private” and enter your premium. Journalists, authors, designers: usually via the KSK (about half). Covered through a job, spouse or pension: “already insured otherwise”.')} <a href={l === 'de' ? '/de/kuenstlersozialkasse/' : '/en/artists-social-insurance-ksk/'} className="underline">{T(l, 'Gehöre ich in die KSK?', 'Do I belong in the KSK?')}</a></p>
      {s.kranken === 'pkv' && <NumberField id={`${id}-p`} label={T(l, 'Ihr eigener PKV-Beitrag im Monat, Kranken und Pflege (ohne Partner und Kinder)', 'Private premium per month (basic cover)')} value={s.pkv} onChange={set('pkv')} unit="€" max={5000} />}
      {s.kranken !== 'pkv' && s.kranken !== 'andere' && <NumberField id={`${id}-z`} label={T(l, 'Zusatzbeitrag Ihrer Krankenkasse', 'Your health fund’s additional rate')} value={s.zusatz} onChange={set('zusatz')} unit="%" max={6} decimals={2} help={T(l, 'Steht auf der Website Ihrer Kasse. Wenn Sie es nicht wissen: Wert lassen.', 'On your fund’s website. If unsure, leave it.')} />}
      {s.kranken === 'gkv' && <Toggle id={`${id}-kg`} label={T(l, 'Mit Krankengeld (Geld von der Kasse, wenn Sie länger als 6 Wochen krank sind)?', 'With sick pay (money from the fund if you are ill for more than 6 weeks)?')} value={s.kg} onChange={set('kg')} options={[opt('0', 'Nein', 'No'), opt('1', 'Ja', 'Yes')]} />}
      <details className="rounded-lg border border-navy-200 px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium text-navy-700">{T(l, 'Verheiratet, Kinder, Kirche? Hier ändern ›', 'Married, children, church? Change here ›')}<span className="block text-xs font-normal text-navy-700">{T(l, `Kinder: ${s.kinder} · Splitting: ${s.split === '1' ? 'ja' : 'nein'} · Kirchensteuer: ${s.kirche === '0' ? 'nein' : s.kirche + ' %'} · ${s.jahr}`, `Children: ${s.kinder} · Joint filing: ${s.split === '1' ? 'yes' : 'no'} · Church tax: ${s.kirche === '0' ? 'no' : s.kirche + '%'} · ${s.jahr}`)}</span></summary>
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
  const rows: Array<[string, string] | [string, string, boolean]> = [
    [T(l, 'Gewinn', 'Profit'), p(a.gewinn)],
    [T(l, 'Einkommensteuer ans Finanzamt', 'Income tax (tax office)'), p(a.est)],
    ...(a.soli > 0 ? [[T(l, 'Solidaritätszuschlag', 'Solidarity surcharge'), p(a.soli)] as [string, string]] : []),
    ...(a.kist > 0 ? [[T(l, 'Kirchensteuer', 'Church tax'), p(a.kist)] as [string, string]] : []),
    ...(a.gewst > 0 ? [[T(l, 'Gewerbesteuer an die Stadt', 'Trade tax (town)'), p(a.gewst)] as [string, string]] : []),
    [s.kranken === 'ksk' ? T(l, 'Künstlersozialkasse (Kranken, Pflege, Rente)', 'Artists’ fund (health, care, pension)') : T(l, 'Kranken- und Pflegeversicherung', 'Health and care insurance'), p(s.kranken === 'ksk' ? a.kv + a.pv + a.rv : a.kv + a.pv)],
    ...(s.kranken === 'ksk' ? [] : [[T(l, 'Rentenversicherung', 'Pension insurance'), ohneRv ? T(l, '0 € (keine Pflicht)', '€0 (not compulsory)') : p(a.rv)] as [string, string]]),
    [T(l, 'Abgaben zusammen', 'Total charges'), `${p(a.summe)} (${formatPercent(a.quote, 0, l)})`, true],
  ];
  const result = (
    <>
      <MentionExemple lang={l} touched={touched} modifiables={8} suppose={T(l, `Beispiel: ${e(D.gewinn)} Gewinn, Gewerbe, gesetzlich versichert, ledig, ohne Kinder`, `Example: ${e(D.gewinn)} profit, trade, statutory health insurance, single, no children`)} />
      <Toggle id={`${id}-per`} label={T(l, 'Anzeigen', 'Show')} value={per} onChange={setPer} options={[{ value: 'monat', label: T(l, 'im Monat', 'per month') }, { value: 'jahr', label: T(l, 'im Jahr', 'per year') }]} />
      <div className="mt-3"><Head label={T(l, m ? 'Bleibt Ihnen im Monat' : 'Bleibt Ihnen im Jahr', m ? 'Left for you per month' : 'Left for you per year')} value={p(a.netto)} /></div>
      <Rows rows={rows} />
      <p data-alerte className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-navy-900">{T(l, `Zurücklegen ${m ? 'im Monat' : 'im Jahr'}: ${p(a.steuern)} für Finanzamt${a.gewst > 0 ? ' und Stadt' : ''}. Die Beiträge bucht die Kasse selbst ab. Umsatzsteuer kommt extra (nicht als Kleinunternehmer).`, `Set aside ${m ? 'per month' : 'per year'}: ${p(a.steuern)} for the tax office${a.gewst > 0 ? ' and town' : ''}. Contributions are debited by the fund. VAT comes on top (not for small businesses).`)}</p>
      {ohneRv && <p className="mt-2 text-sm text-navy-700">{T(l, `Falls doch rentenpflichtig: ${p(rvPflicht)} Rente mehr, Steuer dafür ${p(rvPflicht - (mitRv.summe - a.summe))} weniger.`, `If pension is compulsory after all: ${p(rvPflicht)} more pension, ${p(rvPflicht - (mitRv.summe - a.summe))} less tax.`)}</p>}
      <details data-details className="mt-3 border-t border-navy-200 pt-2 text-sm">
        <summary className="cursor-pointer font-medium text-accent-700">{T(l, 'Details: Vorauszahlungen, Termine, Umsatzsteuer', 'Details: prepayments, dates, VAT')}</summary>
        <Rows rows={[
          [T(l, 'Vorauszahlung Einkommensteuer je Quartal (10. März, Juni, September, Dezember)', 'Income tax prepayment per quarter (10 March, June, September, December)'), vz.festgesetzt ? e(vz.quartal) : T(l, 'keine', 'none')],
          ...(a.gewst > 0 ? [[T(l, 'Vorauszahlung Gewerbesteuer je Quartal (15. Februar, Mai, August, November)', 'Trade tax prepayment per quarter (15 Feb, May, Aug, Nov)'), e(a.gewst / 4)] as [string, string]] : []),
          ...(a.gewst > 0 ? [[T(l, 'Mehrkosten der Gewerbesteuer im Jahr (der Rest wird auf die Einkommensteuer angerechnet, § 35 EStG)', 'Net cost of trade tax per year (the rest is credited against income tax, s. 35 EStG)'), e(Math.max(0, a.gewst - a.gewstAnrechnung))] as [string, string]] : []),
          [T(l, 'Einkommensteuer auf jeden zusätzlichen Euro', 'Income tax on each extra euro'), T(l, `${Math.round(a.grenzsatz * 100)} Cent`, `${Math.round(a.grenzsatz * 100)} cents`)],
        ]} />
        <Note>{T(l, `Im zweiten Jahr kommen mit dem ersten Steuerbescheid oft Nachzahlung und Vorauszahlungen gleichzeitig: hier etwa ${e(a.steuern)} für ein volles erstes Jahr, plus die Vorauszahlungen oben. Deshalb von Anfang an monatlich zurücklegen.`, `In year two the first assessment often brings a back payment and prepayments at once: here about ${e(a.steuern)} for a full first year, plus the prepayments above. Set money aside monthly from the start.`)}</Note>
        <Note>{T(l, 'Umsatzsteuer: 19 % auf jede Nettorechnung (7 % etwa bei Nutzungsrechten an Texten), minus Vorsteuer aus Ihren Einkäufen. Keine bei Kleinunternehmern und bei Heilbehandlungen von Ärzten, Hebammen, Physiotherapeuten, Heilpraktikern (§ 4 Nr. 14 UStG).', 'VAT: 19% on each net invoice, minus input VAT. None for small businesses or for medical treatment (s. 4 no. 14 UStG).')} <a href={l === 'de' ? '/de/kleinunternehmerregelung/' : '/en/small-business-vat-exemption/'} className="underline">{T(l, 'Bin ich Kleinunternehmer?', 'Do I qualify as a small business?')}</a></Note>
        {a.hinweise.map((h) => <Note key={h}>{hinweis[h]}</Note>)}
        <Note>{T(l, `Nur ein kleiner Nebenverdienst, etwa neben der Rente? Einkommensteuer fällt erst an, wenn alle Einkünfte zusammen über ${e(J(jahr).est.gfb)} im Jahr liegen.`, `Only a small side income? Income tax starts only once all income together exceeds ${e(J(jahr).est.gfb)} a year.`)} <a href={l === 'de' ? '/de/steuererklaerung-selbststaendige/' : '/en/tax-return-self-employed/'} className="underline">{T(l, 'Muss ich eine Erklärung abgeben?', 'Do I have to file a return?')}</a></Note>
      </details>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}
