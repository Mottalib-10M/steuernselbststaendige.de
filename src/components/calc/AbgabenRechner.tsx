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
const D = { gewinn: 50000, art: 'gewerbe', hebesatz: 400, kranken: 'gkv', kg: '0', zusatz: 2.9, kinder: 0, pkv: 650, rente: 'keine', rvf: 0, split: '0', kirche: '0', jahr: '2026' };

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
  const rvPflicht = useMemo(() => abgaben({ gewinn: s.gewinn, jahr, taetigkeit: s.art === 'freiberuf' ? 'freiberuf' : 'gewerbe', hebesatz: s.hebesatz, splitting: s.split === '1', kirche: 0, kranken: 'gkv' as Kranken, krankengeld: false, zusatz: s.zusatz / 100, kinder: s.kinder, pkvMonat: 0, rente: 'regel' as Rente, rvFreiwilligMonat: 0 }).rv, [s, jahr]);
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
      <p className="-mt-2 text-xs text-navy-700">{T(l, 'Unsicher? Designer, Illustratoren, Texter, Übersetzer, künstlerische Fotografen, Dozenten, Ärzte, Ingenieure: meist Freier Beruf (keine Gewerbesteuer). Händler, Handwerker, Kurier- und Fahrdienste, Hochzeits- und Passfotografen, Schneiderei, Friseur, Agenturen, Business-Coaching, Marketing- und viele IT-Berater, Webentwickler je nach Tätigkeit: Gewerbe. Im Zweifel Gewerbe wählen, das rechnet vorsichtig.', 'Not sure? Designers, illustrators, writers, translators, artistic photographers, lecturers, doctors, engineers: usually a profession (no trade tax). Retailers, tradespeople, tailoring, hairdressers, courier and driving services, wedding and passport photographers, agencies, business coaching, marketing and many IT consultants, web developers depending on the work: trade. If in doubt, choose trade: it is the cautious estimate.')} <a href={l === 'de' ? '/de/freiberufler-steuern/' : '/en/freelancer-taxes-germany/'} className="underline">{T(l, 'Mehr dazu', 'More')}</a></p>
      {<NumberField id={`${id}-h`} label={T(l, 'Nur bei Gewerbe: Gewerbesteuer-Satz Ihrer Stadt (Hebesatz)', 'Trade only: your town’s trade tax multiplier (Hebesatz)')} value={s.hebesatz} onChange={set('hebesatz')} unit="%" max={1000} help={T(l, 'Steht im Gewerbesteuerbescheid oder auf der Website Ihrer Stadt. Viele Großstädte liegen über 400 %, oft bei 410 bis 490 %. Ihren Satz finden Sie mit der Suche „Hebesatz Gewerbesteuer“ und Ihrer Stadt.', 'In your trade tax notice or on your town’s website. Unknown? Search for your town’s trade tax rate. Large cities are mostly 410 to 490%.')} />}
      <SelectField id={`${id}-k`} label={T(l, 'Krankenversicherung: gesetzlich, über die Künstlersozialkasse (KSK) oder privat', 'Health insurance: statutory, via the artists’ fund (KSK) or private')} value={s.kranken} onChange={set('kranken')} options={[opt('gkv', 'Gesetzlich (Beitrag ganz selbst)', 'Statutory (you pay it all)'), opt('ksk', 'Über die Künstlersozialkasse (etwa halber Beitrag)', 'Artists’ fund KSK (about half)'), opt('pkv', 'Privat', 'Private'), opt('andere', 'Schon anders versichert', 'Already insured otherwise')]} />
      <p className="-mt-2 text-xs text-navy-700">{T(l, 'Privat versichert? „Privat“ wählen und Monatsbeitrag (Kranken + Pflege) eintragen. Illustratoren, Designer, Fotografen, Texter, literarische Übersetzer: meist Pflicht über die KSK, dann zahlen Sie nur etwa die Hälfte. Über Job, Ehepartner oder Rente versichert: „Schon anders versichert“ (Rentner zahlen auf den Gewinn oft trotzdem Beiträge, aber keinen Mindestbeitrag).', 'Privately insured? Choose “private” and enter your monthly premium. Illustrators, designers, photographers, writers, literary translators: usually compulsory via the KSK, then you pay only about half. Covered through a job, spouse or pension: “already insured otherwise” (pensioners often still pay on profit, but no minimum).')}</p>
      {s.kranken === 'pkv' && <NumberField id={`${id}-p`} label={T(l, 'PKV-Beitrag im Monat (Basisanteil)', 'Private premium per month (basic cover)')} value={s.pkv} onChange={set('pkv')} unit="€" max={5000} />}
      {s.kranken !== 'pkv' && s.kranken !== 'andere' && <NumberField id={`${id}-z`} label={T(l, 'Zusatzbeitrag Ihrer Krankenkasse', 'Your health fund’s additional rate')} value={s.zusatz} onChange={set('zusatz')} unit="%" max={6} decimals={2} help={T(l, 'Steht auf der Website Ihrer Kasse. Wenn Sie es nicht wissen: Wert lassen.', 'On your fund’s website. If unsure, leave it.')} />}
      {s.kranken === 'gkv' && <Toggle id={`${id}-kg`} label={T(l, 'Mit Krankengeld (Geld von der Kasse, wenn Sie länger als 6 Wochen krank sind)?', 'With sick pay (money from the fund if you are ill for more than 6 weeks)?')} value={s.kg} onChange={set('kg')} options={[opt('0', 'Nein', 'No'), opt('1', 'Ja', 'Yes')]} />}
      {s.kranken !== 'ksk' && <Toggle id={`${id}-rp`} label={T(l, 'Pflicht in der Rentenversicherung? Handwerker in der Handwerksrolle, Lehrer, Trainer, Coaches oder ein Hauptkunde (über 80 % des Umsatzes): meist Ja. Künstler: oben „KSK“ wählen, die Rente ist dort schon enthalten', 'Compulsory pension insurance? Craftspeople on the trades register, teachers, trainers, coaches or one main client (over 80% of turnover): usually yes. Artists: choose “KSK” above')} value={['keine', 'freiwillig'].includes(s.rente) ? '0' : '1'} onChange={(v) => set('rente')(v === '1' ? 'regel' : 'keine')} options={[opt('1', 'Ja', 'Yes'), opt('0', 'Nein', 'No')]} />}
      {s.kranken !== 'ksk' && !['keine', 'freiwillig'].includes(s.rente) && <SelectField id={`${id}-r`} label={T(l, 'Beitrag', 'Contribution')} value={s.rente} onChange={set('rente')} options={['keine', 'freiwillig'].includes(s.rente) ? [opt('keine', 'Nichts einzahlen', 'Pay nothing'), opt('freiwillig', 'Freiwillig einzahlen', 'Pay voluntarily')] : [opt('regel', 'Regelbeitrag (Standard)', 'Standard contribution'), opt('einkommen', 'Nach Gewinn (auf Antrag)', 'Income-based (on request)'), opt('halb', 'Halber Regelbeitrag (Gründungsjahr und 3 Jahre danach)', 'Half (start year and 3 years after)')]} />}
      {s.kranken !== 'ksk' && <p className="-mt-2 text-xs text-navy-700">{T(l, 'Pflicht für Handwerker in der Handwerksrolle (z. B. Tischler, Elektriker), auch mit Azubi oder Angestellten; nach 18 Jahren Pflichtbeiträgen ist eine Befreiung möglich. Künstler und Publizisten: Pflicht über die KSK (oben bei Krankenversicherung wählen). Ohne eigene Angestellte oft Pflicht für Lehrer, Trainer, Coaches, Hebammen, Pflegekräfte und Selbstständige mit im Wesentlichen nur einem Auftraggeber.', 'Compulsory for craftspeople on the trades register (e.g. joiners, electricians), even with staff or apprentices; exemption possible after 18 years of contributions. Artists and writers: compulsory via the KSK (choose it under health insurance). Without employees often compulsory for teachers, trainers, coaches, midwives, carers and people who work mainly for one client.')} <a href={l === 'de' ? '/de/rentenversicherung-selbststaendige/' : '/en/pension-insurance-self-employed/'} className="underline">{T(l, 'Pflicht prüfen', 'Check')}</a></p>}
      {s.kranken !== 'ksk' && s.rente === 'keine' && <p data-alerte role="note" className="mt-3 border-l-4 border-amber-500 pl-2 text-sm font-semibold text-navy-900">{T(l, `Rentenversicherung 0 €: nur richtig ohne Pflicht. Mit Pflicht zahlen Sie den Regelbeitrag von etwa ${e(rvPflicht / 12)} im Monat oder auf Antrag 18,6 % Ihres Gewinns; Handwerker können sich nach 18 Jahren Pflichtbeiträgen befreien lassen. Vermittelt eine Agentur, ist meist sie der eine Auftraggeber; zwei etwa gleich große Kunden: meist keine Pflicht.`, `Pension insurance €0: only correct if not compulsory. If compulsory (standard contribution) you pay about ${e(rvPflicht / 12)} a month; craftspeople can be exempted after 18 years of contributions. If an agency places you, it is usually your one client; two clients of similar size: usually not compulsory.`)} <a href={l === 'de' ? '/de/rentenversicherung-selbststaendige/' : '/en/pension-insurance-self-employed/'} className="underline">{T(l, 'Pflicht prüfen', 'Check')}</a></p>}
      {s.kranken !== 'ksk' && s.rente === 'freiwillig' && <NumberField id={`${id}-rf`} label={T(l, 'Freiwilliger Beitrag im Monat', 'Voluntary contribution per month')} value={s.rvf} onChange={set('rvf')} unit="€" max={3000} />}
      <details className="rounded-lg border border-navy-200 px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium text-navy-700">{T(l, 'Verheiratet, Kinder, Kirche? Hier ändern ›', 'Married, children, church? Change here ›')}<span className="block text-xs font-normal text-navy-700">{T(l, `Kinder: ${s.kinder} · Splitting: ${s.split === '1' ? 'ja' : 'nein'} · Kirchensteuer: ${s.kirche === '0' ? 'nein' : s.kirche + ' %'} · ${s.jahr}`, `Children: ${s.kinder} · Joint filing: ${s.split === '1' ? 'yes' : 'no'} · Church tax: ${s.kirche === '0' ? 'no' : s.kirche + '%'} · ${s.jahr}`)}</span></summary>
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
    ...(a.gewst > 0 ? [[T(l, 'Gewerbesteuer, zahlen Sie an die Stadt (Vorauszahlung 15. Februar, Mai, August, November)', 'Trade tax, paid to the town (prepayments 15 Feb, May, Aug, Nov)'), e(a.gewst)] as [string, string], [T(l, 'dafür sinkt Ihre Einkommensteuer um (oben schon eingerechnet)', 'in return your income tax falls by (already included above)'), e(a.gewstAnrechnung)] as [string, string], [T(l, 'Gewerbesteuer kostet Sie unterm Strich', 'Net cost of trade tax'), e(Math.max(0, a.gewst - a.gewstAnrechnung))] as [string, string]] : []),
    [T(l, 'Krankenversicherung', 'Health insurance'), e(a.kv)],
    [T(l, 'Pflegeversicherung', 'Long-term care'), e(a.pv)],
    [T(l, 'Rentenversicherung', 'Pension insurance'), a.rv === 0 && s.kranken !== 'ksk' ? T(l, `0 € ohne Pflicht · mit Pflicht ${e(rvPflicht)}`, `€0 if not compulsory · if compulsory ${e(rvPflicht)}`) : e(a.rv)],
    [T(l, 'Abgaben im Jahr', 'Charges per year'), `${e(a.summe)} (${formatPercent(a.quote, 0, l)})`, true],
    [T(l, 'Vorauszahlung Einkommensteuer (nicht Umsatzsteuer) je Quartal (10. März, Juni, September, Dezember)', 'Quarterly income tax prepayment (10 March, June, September, December)'), vz.festgesetzt ? e(vz.quartal) : T(l, 'keine', 'none')],
    ...(a.gewst > 0 ? [[T(l, 'Vorauszahlung Gewerbesteuer je Quartal (15. Februar, Mai, August, November)', 'Quarterly trade tax prepayment (15 Feb, May, Aug, Nov)'), e(a.gewst / 4)] as [string, string]] : []),
    [T(l, 'Einkommensteuer auf jeden zusätzlichen Euro (Krankenkasse kommt dazu)', 'Income tax on each extra euro (health insurance comes on top)'), T(l, `${Math.round(a.grenzsatz * 100)} Cent`, `${Math.round(a.grenzsatz * 100)} cents`)],
  ];
  const result = (
    <>
      <MentionExemple lang={l} touched={touched} modifiables={8} suppose={T(l, `Beispiel: ${e(D.gewinn)} Gewinn, Gewerbe, gesetzlich versichert, ledig, ohne Kinder`, `Example: ${e(D.gewinn)} profit, trade, statutory health insurance, single, no children`)} />
      <Head label={Object.keys(touched).length ? T(l, 'Bleibt Ihnen im Monat', 'Left for you per month') : T(l, 'Im Beispiel bleiben im Monat', 'In the example, left per month')} value={e(a.nettoMonat)} sub={T(l, `${e(a.netto)} im Jahr nach Steuern und Versicherung`, `${e(a.netto)} a year after tax and insurance`)} />
      <p data-alerte className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-base font-semibold text-navy-900">{T(l, `Monatlich zurücklegen: ${e(a.steuern / 12)} für Finanzamt${a.gewst > 0 ? ' und Stadt' : ''}, plus Umsatzsteuer aus Ihren Rechnungen (außer als Kleinunternehmer). Dazu buchen Kranken- und Rentenversicherung ${e((a.kv + a.pv + a.rv) / 12)} selbst ab; zusammen ${e(a.summe / 12)} im Monat.`, `Set aside each month: ${e(a.steuern / 12)} for the tax office${a.gewst > 0 ? ' and town' : ''}, plus VAT on your invoices (unless small business).`)}</p>
      <Rows rows={[[T(l, 'Geht insgesamt monatlich ab', 'Goes out in total each month'), e(a.summe / 12), true], [T(l, 'davon für das Finanzamt (Einkommensteuer)', 'of which for the tax office (income tax)'), e((a.steuern - a.gewst) / 12)], ...(a.gewst > 0 ? [[T(l, 'davon für die Stadt (Gewerbesteuer; dafür sinkt die Einkommensteuer)', 'of which for the town (trade tax)'), e(a.gewst / 12)] as [string, string]] : []), [T(l, s.kranken === 'ksk' ? 'davon an die Künstlersozialkasse' : 'davon zahlen Sie direkt an die Krankenkasse', s.kranken === 'ksk' ? 'of which to the KSK' : 'of which to the health fund (health and care)'), e((a.kv + a.pv) / 12)], ...(a.rv > 0 ? [[T(l, 'davon an die Rentenversicherung', 'of which to pension insurance'), e(a.rv / 12)] as [string, string]] : []), ...rows.map((r, i) => (i < rows.findIndex((x) => x[2]) ? [`${r[0]} ${T(l, '(im Jahr)', '(per year)')}`, r[1]] as [string, string] : r))]} />
      <Note>{T(l, `Erst seit Kurzem selbstständig? Achtung im zweiten Jahr: Mit dem ersten Steuerbescheid kommen oft Nachzahlung und Vorauszahlungen gleichzeitig, hier etwa ${e(a.steuern)} (Einkommen- und Gewerbesteuer zusammen) für ein volles erstes Jahr (bei Start im Laufe des Jahres weniger) plus ${vz.festgesetzt ? e(vz.quartal) : e(0)} Einkommensteuer${a.gewst > 0 ? ` und ${e(a.gewst / 4)} Gewerbesteuer` : ''} je Quartal. Legen Sie deshalb von Anfang an monatlich zurück.`, `Only recently self-employed? Watch out in year two: the first tax assessment often brings a back payment and prepayments at the same time, here about ${e(a.steuern)} for a full first year (less if you started mid-year) plus ${vz.festgesetzt ? e(vz.quartal) : e(0)} per quarter. Set money aside every month from the start.`)}</Note>
      <Note>{T(l, 'Dazu kommt die Umsatzsteuer aus Ihren Rechnungen (außer als Kleinunternehmer): 19 % auf jede Nettorechnung, abzüglich der Vorsteuer aus Ihren Einkäufen. Bei 3.000 € netto im Monat sind das etwa 570 €, die Sie zusätzlich zurücklegen.', 'On top comes the VAT on your invoices (unless you are a small business): 19% on each net invoice, minus input VAT on your purchases. At €3,000 net a month that is about €570 to set aside as well.')}</Note>
      {a.hinweise.map((h) => <Note key={h}>{hinweis[h]}</Note>)}
      {s.art === 'gewerbe' && <Note>{T(l, `Gewerbesteuer kurz: Die ersten ${e(J(jahr).gewst.freibetrag)} Gewinn sind frei. Bis etwa ${Math.round(J(jahr).gewst.anrechnung_faktor * 100)} % Hebesatz sinkt die Einkommensteuer fast um denselben Betrag; darüber bleibt ein Rest (Zeile „kostet Sie unterm Strich“).`, `Trade tax in short: the first ${e(J(jahr).gewst.freibetrag)} of profit are exempt. Up to a multiplier of about ${Math.round(J(jahr).gewst.anrechnung_faktor * 100)}% you get most of the rest back through lower income tax.`)}</Note>}
      <Note>{T(l, `Gerade gegründet oder mehr als ${e(J(jahr).kleinunternehmer.vorjahr)} Umsatz im Vorjahr? Prüfen Sie, ob Sie Umsatzsteuer auf Ihre Rechnungen schreiben müssen:`, `Just started, or more than ${e(J(jahr).kleinunternehmer.vorjahr)} turnover last year? Check whether you must charge VAT:`)} <a href={l === 'de' ? '/de/kleinunternehmerregelung/' : '/en/small-business-vat-exemption/'} className="underline">{T(l, 'Bin ich Kleinunternehmer?', 'Do I qualify as a small business?')}</a></Note>
      <Note>{T(l, `Nur ein kleiner Nebenverdienst, etwa neben der Rente? Einkommensteuer fällt erst an, wenn alle Einkünfte zusammen, auch der steuerpflichtige Teil der Rente, über ${e(J(jahr).est.gfb)} im Jahr liegen.`, `Only a small side income, e.g. next to a pension? Income tax starts only once all income together, including the taxable part of the pension, exceeds ${e(J(jahr).est.gfb)} a year.`)} <a href={l === 'de' ? '/de/steuererklaerung-selbststaendige/' : '/en/tax-return-self-employed/'} className="underline">{T(l, 'Muss ich eine Erklärung abgeben?', 'Do I have to file a return?')}</a></Note>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}
