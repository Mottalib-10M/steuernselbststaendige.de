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
const D = { gewinn: 50000, art: 'freiberuf', hebesatz: 400, kranken: 'gkv', kg: '0', zusatz: 2.9, kinder: 0, pkv: 650, rente: 'keine', rvf: 0, split: '0', kirche: '0', jahr: '2026' };

export default function AbgabenRechner({ lang = 'de', id = 'rechner' }: { lang?: L; id?: string }) {
  const l = lang;
  const [s, setS] = useState(D);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const u = readParams(window.location.search);
    if ([...u.keys()].length === 0) return;
    setS({ gewinn: num(u, 'g', D.gewinn), art: str(u, 'a', D.art), hebesatz: num(u, 'h', D.hebesatz), kranken: str(u, 'k', D.kranken), kg: str(u, 'kg', D.kg), zusatz: num(u, 'z', D.zusatz), kinder: num(u, 'c', D.kinder), pkv: num(u, 'p', D.pkv), rente: str(u, 'r', D.rente), rvf: num(u, 'rf', D.rvf), split: str(u, 's', D.split), kirche: str(u, 'ki', D.kirche), jahr: str(u, 'j', D.jahr) });
    setTouched({ gewinn: true });
  }, []);
  const set = <K extends keyof typeof D>(k: K) => (v: (typeof D)[K]) => { setS((o) => ({ ...o, [k]: v })); setTouched((o) => ({ ...o, [k]: true })); };
  useEffect(() => { updateURL({ g: s.gewinn, a: s.art, h: s.hebesatz, k: s.kranken, kg: s.kg, z: s.zusatz, c: s.kinder, p: s.pkv, r: s.rente, rf: s.rvf, s: s.split, ki: s.kirche, j: s.jahr }); }, [s]);

  const jahr = s.jahr === '2027' ? 2027 : 2026;
  const a = useMemo(() => abgaben({
    gewinn: s.gewinn, jahr, taetigkeit: s.art === 'freiberuf' ? 'freiberuf' : 'gewerbe', hebesatz: s.hebesatz, splitting: s.split === '1',
    kirche: s.kirche === '8' ? 0.08 : s.kirche === '9' ? 0.09 : 0, kranken: (s.kranken === 'andere' ? 'pkv' : s.kranken) as Kranken, krankengeld: s.kg === '1', zusatz: s.zusatz / 100,
    kinder: s.kinder, pkvMonat: s.kranken === 'andere' ? 0 : s.pkv, rente: s.rente as Rente, rvFreiwilligMonat: s.rvf,
  }), [s, jahr]);
  const vz = vorauszahlung(a.est + a.soli + a.kist, jahr);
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
      <Toggle id={`${id}-a`} label={T(l, 'Tätigkeit', 'Activity')} value={s.art} onChange={set('art')} options={[opt('gewerbe', 'Gewerbe', 'Trade'), opt('freiberuf', 'Freier Beruf', 'Profession')]} />
      <p className="-mt-2 text-xs text-navy-700">{T(l, 'Unsicher? Designer, Texter, Übersetzer, künstlerische Fotografen, Ärzte, Ingenieure: meist Freier Beruf (keine Gewerbesteuer). Händler, Handwerker, Schneiderei, Friseur, Agenturen, viele IT-Berater: Gewerbe. Im Zweifel Gewerbe wählen, das rechnet vorsichtig.', 'Not sure? Designers, writers, translators, artistic photographers, doctors, engineers: usually a profession (no trade tax). Retailers, tradespeople, tailoring, hairdressers, agencies, many IT consultants: trade. If in doubt, choose trade: it is the cautious estimate.')} <a href={l === 'de' ? '/de/freiberufler-steuern/' : '/en/freelancer-taxes-germany/'} className="underline">{T(l, 'Mehr dazu', 'More')}</a></p>
      {s.art === 'gewerbe' && <NumberField id={`${id}-h`} label={T(l, 'Gewerbesteuer-Satz Ihrer Stadt (Hebesatz)', 'Your town’s trade tax multiplier (Hebesatz)')} value={s.hebesatz} onChange={set('hebesatz')} unit="%" max={1000} help={T(l, 'Steht auf der Website Ihrer Stadt. Wenn Sie es nicht wissen: 400 % lassen.', 'On your town’s website. If unsure, leave 400%.')} />}
      <SelectField id={`${id}-k`} label={T(l, 'Krankenversicherung', 'Health insurance')} value={s.kranken} onChange={set('kranken')} options={[opt('gkv', 'Gesetzlich (Beitrag ganz selbst)', 'Statutory (you pay it all)'), opt('ksk', 'Über die Künstlersozialkasse (etwa halber Beitrag)', 'Artists’ fund KSK (about half)'), opt('pkv', 'Privat', 'Private'), opt('andere', 'Schon anders versichert', 'Already insured otherwise')]} />
      <p className="-mt-2 text-xs text-navy-700">{T(l, 'Künstler, Fotografen, Designer, Texter: oft über die KSK. Über Job, Ehepartner oder Rente versichert: „Schon anders versichert“ (Rentner zahlen auf den Gewinn oft trotzdem Beiträge, aber keinen Mindestbeitrag).', 'Artists, photographers, designers, writers: often via the KSK. Covered through a job, spouse or pension: “already insured otherwise” (pensioners often still pay on profit, but no minimum).')}</p>
      {s.kranken === 'pkv' && <NumberField id={`${id}-p`} label={T(l, 'PKV-Beitrag im Monat (Basisanteil)', 'Private premium per month (basic cover)')} value={s.pkv} onChange={set('pkv')} unit="€" max={5000} />}
      {s.kranken !== 'pkv' && s.kranken !== 'andere' && <NumberField id={`${id}-z`} label={T(l, 'Zusatzbeitrag Ihrer Krankenkasse', 'Your health fund’s additional rate')} value={s.zusatz} onChange={set('zusatz')} unit="%" max={6} decimals={2} help={T(l, 'Steht auf der Website Ihrer Kasse. Wenn Sie es nicht wissen: Wert lassen.', 'On your fund’s website. If unsure, leave it.')} />}
      {s.kranken === 'gkv' && <Toggle id={`${id}-kg`} label={T(l, 'Mit Krankengeld (Geld von der Kasse, wenn Sie länger als 6 Wochen krank sind)?', 'With sick pay (money from the fund if you are ill for more than 6 weeks)?')} value={s.kg} onChange={set('kg')} options={[opt('0', 'Nein', 'No'), opt('1', 'Ja', 'Yes')]} />}
      {s.kranken !== 'ksk' && <SelectField id={`${id}-r`} label={T(l, 'Rentenversicherung', 'Pension insurance')} value={s.rente} onChange={set('rente')} options={[opt('keine', 'Keine Pflicht', 'Not compulsory'), opt('einkommen', 'Pflicht, einkommensgerecht', 'Compulsory, income-based'), opt('regel', 'Pflicht, Regelbeitrag', 'Compulsory, standard'), opt('halb', 'Pflicht, halber Regelbeitrag (Gründer)', 'Compulsory, half (founders)'), opt('freiwillig', 'Freiwillig, eigener Betrag', 'Voluntary, own amount')]} />}
      {s.kranken !== 'ksk' && <p className="-mt-2 text-xs text-navy-700">{T(l, 'Pflicht ist sie oft für Handwerker in der Handwerksrolle (z. B. Elektriker), Lehrer, Trainer und Coaches, Hebammen, Pflegekräfte und für Selbstständige ohne Angestellte mit im Wesentlichen nur einem Auftraggeber.', 'Often compulsory for registered craftspeople (e.g. electricians), teachers, trainers and coaches, midwives, carers, and self-employed people without staff who work mainly for one client.')} <a href={l === 'de' ? '/de/rentenversicherung-selbststaendige/' : '/en/pension-insurance-self-employed/'} className="underline">{T(l, 'Pflicht prüfen', 'Check')}</a></p>}
      {s.kranken !== 'ksk' && s.rente === 'freiwillig' && <NumberField id={`${id}-rf`} label={T(l, 'Freiwilliger Beitrag im Monat', 'Voluntary contribution per month')} value={s.rvf} onChange={set('rvf')} unit="€" max={3000} />}
      <details className="rounded-lg border border-navy-200 px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium text-navy-700">{T(l, 'Familie, Kirche, Jahr', 'Family, church, year')}<span className="block text-xs font-normal text-navy-700">{T(l, `Kinder: ${s.kinder} · Splitting: ${s.split === '1' ? 'ja' : 'nein'} · Kirchensteuer: ${s.kirche === '0' ? 'nein' : s.kirche + ' %'} · ${s.jahr}`, `Children: ${s.kinder} · Joint filing: ${s.split === '1' ? 'yes' : 'no'} · Church tax: ${s.kirche === '0' ? 'no' : s.kirche + '%'} · ${s.jahr}`)}</span></summary>
        <div className="mt-3 space-y-3">
          <NumberField id={`${id}-c`} label={T(l, 'Kinder (für die Pflegeversicherung)', 'Children (for long-term care)')} value={s.kinder} onChange={set('kinder')} max={10} />
          <Toggle id={`${id}-s`} label={T(l, 'Verheiratet, Partner ohne eigenes Einkommen (Splitting)', 'Married, partner without income (joint filing)')} value={s.split} onChange={set('split')} options={[opt('0', 'Nein', 'No'), opt('1', 'Ja', 'Yes')]} />
          <SelectField id={`${id}-ki`} label={T(l, 'Kirchensteuer', 'Church tax')} value={s.kirche} onChange={set('kirche')} options={[opt('0', 'Keine', 'None'), opt('9', '9 % (die meisten Länder)', '9% (most states)'), opt('8', '8 % (Bayern, Baden-Württemberg)', '8% (Bavaria, Baden-Württemberg)')]} />
          <Toggle id={`${id}-j`} label={T(l, 'Jahr', 'Year')} value={s.jahr} onChange={set('jahr')} options={[opt('2026', '2026', '2026'), opt('2027', '2027', '2027')]} />
        </div>
      </details>
    </>
  );

  const rows: Array<[string, string] | [string, string, boolean]> = [
    [T(l, 'Einkommensteuer', 'Income tax'), e(a.est)],
    [T(l, 'Solidaritätszuschlag', 'Solidarity surcharge'), e(a.soli)],
    ...(a.kist > 0 ? [[T(l, 'Kirchensteuer', 'Church tax'), e(a.kist)] as [string, string]] : []),
    ...(a.gewst === 0 ? [[T(l, 'Gewerbesteuer', 'Trade tax'), s.art === 'freiberuf' ? T(l, '0 € (Freier Beruf: keine)', '€0 (profession: none)') : e(0)] as [string, string]] : []),
    ...(a.gewst > 0 ? [[T(l, 'Gewerbesteuer', 'Trade tax'), e(a.gewst)] as [string, string], [T(l, 'davon bekommen Sie über eine niedrigere Einkommensteuer zurück', 'of which you get back through lower income tax'), e(a.gewstAnrechnung)] as [string, string]] : []),
    [T(l, 'Krankenversicherung', 'Health insurance'), e(a.kv)],
    [T(l, 'Pflegeversicherung', 'Long-term care'), e(a.pv)],
    [T(l, 'Rentenversicherung', 'Pension insurance'), e(a.rv)],
    [T(l, 'Abgaben im Jahr', 'Charges per year'), `${e(a.summe)} (${formatPercent(a.quote, 0, l)})`, true],
    [T(l, 'Vorauszahlung Einkommensteuer je Quartal (10. März, Juni, September, Dezember)', 'Quarterly income tax prepayment (10 March, June, September, December)'), vz.festgesetzt ? e(vz.quartal) : T(l, 'keine', 'none')],
    [T(l, 'Von jedem weiteren Euro Gewinn gehen an Steuern', 'Tax taken from each extra euro of profit'), formatPercent(a.grenzsatz, 0, l)],
  ];
  const result = (
    <>
      <MentionExemple lang={l} touched={touched} modifiables={8} suppose={T(l, `Beispiel: ${e(D.gewinn)} Gewinn, Freier Beruf, gesetzlich versichert, ledig, ohne Kinder`, `Example: ${e(D.gewinn)} profit, profession, statutory health insurance, single, no children`)} />
      <Head label={Object.keys(touched).length ? T(l, 'Bleibt Ihnen im Monat', 'Left for you per month') : T(l, 'Im Beispiel bleiben im Monat', 'In the example, left per month')} value={e(a.nettoMonat)} sub={T(l, `${e(a.netto)} im Jahr nach Steuern und Versicherung`, `${e(a.netto)} a year after tax and insurance`)} />
      <Rows rows={[[T(l, 'Insgesamt monatlich zurücklegen', 'Set aside in total each month'), e(a.summe / 12), true], [T(l, 'davon fürs Finanzamt', 'of which for the tax office'), e(a.steuern / 12)], [T(l, s.kranken === 'ksk' ? 'davon an die Künstlersozialkasse' : 'davon an die Krankenkasse (Kranken- und Pflegeversicherung)', s.kranken === 'ksk' ? 'of which to the KSK' : 'of which to the health fund (health and care)'), e((a.kv + a.pv) / 12)], ...(a.rv > 0 ? [[T(l, 'davon an die Rentenversicherung', 'of which to pension insurance'), e(a.rv / 12)] as [string, string]] : []), ...rows.map((r, i) => (i < rows.findIndex((x) => x[2]) ? [`${r[0]} ${T(l, '(im Jahr)', '(per year)')}`, r[1]] as [string, string] : r))]} />
      {a.hinweise.map((h) => <Note key={h}>{hinweis[h]}</Note>)}
      {s.art === 'gewerbe' && <Note>{T(l, `Gewerbesteuer kurz: Die ersten ${e(J(jahr).gewst.freibetrag)} Gewinn sind frei. Den Rest bekommen Sie bei einem Hebesatz bis etwa ${Math.round(J(jahr).gewst.anrechnung_faktor * 100)} % größtenteils über eine niedrigere Einkommensteuer zurück.`, `Trade tax in short: the first ${e(J(jahr).gewst.freibetrag)} of profit are exempt. Up to a multiplier of about ${Math.round(J(jahr).gewst.anrechnung_faktor * 100)}% you get most of the rest back through lower income tax.`)}</Note>}
      <Note>{T(l, 'Gerade gegründet? Prüfen Sie auch, ob Sie Umsatzsteuer auf Ihre Rechnungen schreiben müssen:', 'Just started? Also check whether you must charge VAT:')} <a href={l === 'de' ? '/de/kleinunternehmerregelung/' : '/en/small-business-vat-exemption/'} className="underline">{T(l, 'Bin ich Kleinunternehmer?', 'Do I qualify as a small business?')}</a></Note>
      <Note>{T(l, `Nur ein kleiner Nebenverdienst, etwa neben der Rente? Einkommensteuer fällt erst an, wenn alle Einkünfte zusammen, auch der steuerpflichtige Teil der Rente, über ${e(J(jahr).est.gfb)} im Jahr liegen.`, `Only a small side income, e.g. next to a pension? Income tax starts only once all income together, including the taxable part of the pension, exceeds ${e(J(jahr).est.gfb)} a year.`)} <a href={l === 'de' ? '/de/steuererklaerung-selbststaendige/' : '/en/tax-return-self-employed/'} className="underline">{T(l, 'Muss ich eine Erklärung abgeben?', 'Do I have to file a return?')}</a></Note>
      <Note>{T(l, 'Achtung im zweiten Jahr: Mit dem ersten Steuerbescheid kommen oft Nachzahlung und Vorauszahlungen gleichzeitig. Legen Sie deshalb von Anfang an monatlich zurück.', 'Watch out in year two: the first tax assessment often brings a back payment and prepayments at the same time. Set money aside every month from the start.')}</Note>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}
