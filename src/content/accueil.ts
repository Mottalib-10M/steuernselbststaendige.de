/**
 * Hauptseite (Pillar-Seite) « Steuern Selbstständige »: Text rund um den Abgabenrechner.
 * Alle Beträge kommen aus params (H.M.J) oder werden mit dem Motor gerechnet (H.M.abgaben).
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';

/** Die drei Beispielfälle des Textes (Annahmen: ledig, keine Kirche, GKV ohne Krankengeld, kinderlos, keine RV-Pflicht). */
const FAELLE = [
  { gewinn: 30000, taetigkeit: 'gewerbe' as const, hebesatz: 400 },
  { gewinn: 50000, taetigkeit: 'freiberuf' as const, hebesatz: 400 },
  { gewinn: 100000, taetigkeit: 'gewerbe' as const, hebesatz: 450 },
];
const faelle = (H: Helpers) => FAELLE.map((f) => ({ ...f, r: H.M.abgaben(f) }));

function beispielTabelle(H: Helpers): string {
  const de = H.lang === 'de';
  const fs = faelle(H);
  const kopf = de
    ? ['', `${H.eur(fs[0].gewinn)} Gewerbe, ${H.num(fs[0].hebesatz)} %`, `${H.eur(fs[1].gewinn)} freiberuflich`, `${H.eur(fs[2].gewinn)} Gewerbe, ${H.num(fs[2].hebesatz)} %`]
    : ['', `${H.eur(fs[0].gewinn)} trade, ${H.num(fs[0].hebesatz)} %`, `${H.eur(fs[1].gewinn)} freelance`, `${H.eur(fs[2].gewinn)} trade, ${H.num(fs[2].hebesatz)} %`];
  const z = (label: string, f: (r: (typeof fs)[number]['r']) => string) => [label, ...fs.map((x) => f(x.r))];
  const rows = [
    z(de ? 'Zu versteuerndes Einkommen' : 'Taxable income (zvE)', (r) => H.eur(r.zve)),
    z(de ? 'Einkommensteuer (nach § 35)' : 'Income tax (after s. 35 credit)', (r) => H.eur(r.est)),
    z(de ? 'Solidaritätszuschlag' : 'Solidarity surcharge', (r) => H.eur(r.soli)),
    z(de ? 'Gewerbesteuer' : 'Trade tax', (r) => H.eur(r.gewst)),
    z(de ? 'davon angerechnet' : 'of which credited', (r) => H.eur(r.gewstAnrechnung)),
    z(de ? 'Krankenversicherung' : 'Health insurance', (r) => H.eur(r.kv)),
    z(de ? 'Pflegeversicherung' : 'Long-term care insurance', (r) => H.eur(r.pv)),
    z(de ? 'Abgaben gesamt' : 'Total charges', (r) => H.eur(r.summe)),
    z(de ? 'Quote' : 'Share of profit', (r) => H.pct(r.quote, 1)),
    z(de ? 'Bleibt pro Monat' : 'Left per month', (r) => `<strong>${H.eur(r.nettoMonat)}</strong>`),
    z(de ? 'ESt-Vorauszahlung je Termin' : 'Income tax prepayment per date', (r) => H.eur(H.M.vorauszahlung(r.est).quartal)),
  ];
  const cap = de
    ? 'Gerechnet mit dem Motor dieser Seite für 2026: ledig, ohne Kirchensteuer, gesetzlich versichert ohne Krankengeld, durchschnittlicher Zusatzbeitrag, kinderlos, keine Rentenversicherungspflicht.'
    : 'Computed with this site’s engine for 2026: single, no church tax, statutory health insurance without sick pay, average supplementary rate, no children, no compulsory pension insurance.';
  return H.table(kopf, rows, cap, ['l', 'r', 'r', 'r']);
}

function aenderungen(H: Helpers): string {
  const a = H.M.J(2026), b = H.M.J(2027), ra = H.M.rvEckwerte(2026), rb = H.M.rvEckwerte(2027);
  const de = H.lang === 'de';
  const rows: Array<Array<string>> = [
    [de ? 'Bezugsgröße (Monat)' : 'Reference value (month)', H.eur(a.bezugsgroesse_monat), H.eur(b.bezugsgroesse_monat)],
    [de ? 'Beitragsbemessungsgrenze RV (Monat)' : 'Pension contribution ceiling (month)', H.eur(a.bbg_rv_monat), H.eur(b.bbg_rv_monat)],
    [de ? 'Beitragsbemessungsgrenze KV/PV (Monat)' : 'Health/care contribution ceiling (month)', H.eur(a.bbg_kv_monat, 2), H.eur(b.bbg_kv_monat, 2)],
    [de ? 'Mindestbemessung freiwillige KV (Monat)' : 'Minimum base, voluntary health insurance (month)', H.eur(a.kv.mindest_monat, 2), H.eur(b.kv.mindest_monat, 2)],
    [de ? 'Geringfügigkeitsgrenze (Monat)' : 'Marginal-earnings threshold (month)', H.eur(a.geringfuegig_monat), H.eur(b.geringfuegig_monat)],
    [de ? 'RV-Regelbeitrag (Monat)' : 'Standard pension contribution (month)', H.eur(ra.regel, 2), H.eur(rb.regel, 2)],
    [de ? 'Halber Regelbeitrag (Monat)' : 'Half standard contribution (month)', H.eur(ra.halb, 2), H.eur(rb.halb, 2)],
    [de ? 'RV-Höchstbeitrag (Monat)' : 'Maximum pension contribution (month)', H.eur(ra.hoechst, 2), H.eur(rb.hoechst, 2)],
    [de ? 'Künstlersozialabgabe' : 'Artists’ social levy (paid by clients)', H.pct(a.ksk.abgabe, 1), H.pct(b.ksk.abgabe, 1)],
    [de ? 'KSK-Mindestbemessung KV (Jahr)' : 'KSK minimum base, health (year)', H.eur(a.ksk.kv_mindest_jahr), H.eur(b.ksk.kv_mindest_jahr)],
    [de ? 'Höchstbetrag Altersvorsorge (§ 10 EStG)' : 'Cap on deductible pension contributions', H.eur(a.altersvorsorge_hoechst), H.eur(b.altersvorsorge_hoechst)],
    [de ? 'Grundfreibetrag (geltendes Recht)' : 'Basic allowance (law in force)', H.eur(a.est.gfb), H.eur(b.est.gfb)],
  ];
  return H.table(de ? ['Wert', '2026', '2027'] : ['Value', '2026', '2027'], rows, de ? 'Werte 2026 und 2027 aus den Rechengrößen und Verordnungen (Stand dieser Seite)' : 'Values for 2026 and 2027 from the published figures and ordinances (as of this page)', ['l', 'r', 'r']);
}

function kalender(H: Helpers, jahr: number): string {
  const de = H.lang === 'de';
  const t = H.M.vorauszahlungsTermine(jahr);
  const f = H.M.J(2027).fristen;
  const rows = de
    ? [
      ['11. Januar 2027', 'Umsatzsteuer-Voranmeldung für Dezember bzw. das 4. Quartal des Vorjahres; mit Dauerfristverlängerung einen Monat später'],
      ['10. Februar', 'Voranmeldung Januar (Monatszahler); Antrag auf Dauerfristverlängerung samt Sondervorauszahlung für Monatszahler'],
      [H.date(t[0]), 'Einkommensteuer-Vorauszahlung 1. Quartal; Voranmeldung Februar'],
      ['12. April 2027', 'Voranmeldung März bzw. 1. Quartal'],
      [H.date(t[1]), 'Einkommensteuer-Vorauszahlung 2. Quartal; Voranmeldung Mai'],
      ['12. Juli 2027', 'Voranmeldung Juni bzw. 2. Quartal'],
      [H.date(f.ohne_berater), `Einkommensteuer-, Umsatzsteuer- und ggf. Gewerbesteuererklärung ${f.veranlagungsjahr} ohne Steuerberater`],
      [H.date(t[2]), 'Einkommensteuer-Vorauszahlung 3. Quartal; Voranmeldung August'],
      ['11. Oktober 2027', 'Voranmeldung September bzw. 3. Quartal'],
      [H.date(t[3]), 'Einkommensteuer-Vorauszahlung 4. Quartal; Voranmeldung November'],
      [H.date(f.mit_berater), `Erklärungen ${f.veranlagungsjahr} mit Steuerberater`],
    ]
    : [
      ['11 January 2027', 'VAT advance return for December or Q4 of the previous year; one month later with a permanent extension'],
      ['10 February', 'January return (monthly filers); application for the permanent extension with the special prepayment for monthly filers'],
      [H.date(t[0]), 'Income tax prepayment Q1; February VAT return'],
      ['12 April 2027', 'March or Q1 VAT return'],
      [H.date(t[1]), 'Income tax prepayment Q2; May VAT return'],
      ['12 July 2027', 'June or Q2 VAT return'],
      [H.date(f.ohne_berater), `Income tax, annual VAT and, if applicable, trade tax returns for ${f.veranlagungsjahr} without an adviser`],
      [H.date(t[2]), 'Income tax prepayment Q3; August VAT return'],
      ['11 October 2027', 'September or Q3 VAT return'],
      [H.date(t[3]), 'Income tax prepayment Q4; November VAT return'],
      [H.date(f.mit_berater), `Returns for ${f.veranlagungsjahr} filed through a tax adviser`],
    ];
  return H.table(de ? ['Termin', 'Was fällig ist'] : ['Date', 'What is due'], rows, de ? `Steuerkalender ${jahr} für Selbstständige` : `Tax calendar ${jahr} for the self-employed`, ['l', 'l']);
}

const de: PageText = {
  slug: '',
  nav: 'Abgabenrechner',
  card: 'Alle Steuern und Beiträge von Selbstständigen in einem Rechner, mit Vorauszahlung und Werten 2027.',
  title: 'Steuern Selbstständige 2026: Abgaben, Vorauszahlung, Netto',
  description: 'Steuern Selbstständige 2026: Einkommensteuer, Soli, Gewerbesteuer mit Anrechnung, Kranken-, Pflege- und Rentenversicherung in einem Rechner. Mit Werten 2027.',
  h1: 'Steuern Selbstständige 2026: was vom Gewinn wirklich bleibt',
  intro: 'Geben Sie Ihren Jahresgewinn ein: Der Rechner zeigt, welche Steuern Selbstständige zahlen (Einkommensteuer, Soli, Kirchensteuer, Gewerbesteuer nach Anrechnung) und dazu Kranken-, Pflege- und Rentenversicherung, die Vorauszahlung und den Betrag, der Ihnen pro Monat bleibt.',
  resume: (H) => {
    const w = H.M.J(2026); const r = faelle(H)[1].r;
    return `Selbstständige zahlen in Deutschland Einkommensteuer nach § 32a EStG auf den Gewinn abzüglich Vorsorgeaufwendungen. Steuerfrei bleibt 2026 der Grundfreibetrag von ${H.eur(w.est.gfb)}, danach steigt der Satz von ${H.pct(H.M.grenzsteuersatz(w.est.gfb), 0)} bis ${H.pct(w.est.m3, 0)} und ab ${H.eur(w.est.z3 + 1)} auf ${H.pct(w.est.m4, 0)}. Der Solidaritätszuschlag fällt erst an, wenn die Einkommensteuer ${H.eur(w.soli.freigrenze)} übersteigt. Gewerbetreibende zahlen Gewerbesteuer auf den Gewinn über ${H.eur(w.gewst.freibetrag)}, die über § 35 EStG mit dem ${H.num(w.gewst.anrechnung_faktor, 1)}-fachen Messbetrag auf die Einkommensteuer angerechnet wird. Freiberufler zahlen keine. Hinzu kommen die freiwillige Kranken- und Pflegeversicherung, die der Selbstständige allein trägt, mindestens auf ${H.eur(w.kv.mindest_monat, 2)} im Monat, und die Rentenversicherung nur bei Pflicht oder über die Künstlersozialkasse. Ein Freiberufler mit ${H.eur(FAELLE[1].gewinn)} Gewinn behält so etwa ${H.eur(r.nettoMonat)} im Monat. Die Einkommensteuer wird vierteljährlich am 10. März, Juni, September und Dezember vorausgezahlt. Die Umsatzsteuer ist dagegen kein Kostenfaktor, sie wird nur weitergeleitet.`;
  },
  faqs: (H) => {
    const w = H.M.J(2026); const fs = faelle(H);
    return [
      { q: 'Warum zieht der Rechner Kranken- und Pflegeversicherung vor der Einkommensteuer ab?', a: `Weil Beiträge zur Basis-Krankenversicherung und zur Pflegeversicherung nach § 10 EStG als Sonderausgaben abziehbar sind. Sie mindern das zu versteuernde Einkommen, bevor der Tarif greift. Bei ${H.eur(fs[0].gewinn)} Gewinn sinkt das zu versteuernde Einkommen dadurch auf ${H.eur(fs[0].r.zve)}. Wer Krankengeld wählt, kann den darauf entfallenden Anteil von ${H.pct(w.kv_krankengeld_nicht_abziehbar, 0)} der KV-Beiträge nicht absetzen, das berücksichtigt der Rechner.` },
      { q: 'Kostet die Gewerbesteuer einen Gewerbetreibenden unterm Strich etwas?', a: `Bis zu einem Hebesatz von etwa ${H.num(w.gewst.anrechnung_faktor * 100)} % meist kaum, weil § 35 EStG das ${H.num(w.gewst.anrechnung_faktor, 1)}-fache des Messbetrags von der Einkommensteuer abzieht. Liegt der Hebesatz höher, bleibt ein Rest. Im Beispiel mit ${H.eur(fs[2].gewinn)} Gewinn und ${H.num(fs[2].hebesatz)} % bleiben von ${H.eur(fs[2].r.gewst)} Gewerbesteuer ${H.eur(fs[2].r.gewstNetto)} als echte Mehrbelastung. Auf die Kirchensteuer wirkt die Anrechnung nicht.` },
      { q: 'Wie hoch ist die erste Vorauszahlung nach einem guten Gründungsjahr?', a: `Das Finanzamt setzt sie mit dem ersten Steuerbescheid fest, auf Basis der dort festgesetzten Einkommensteuer, verteilt auf vier Termine. Bei ${H.eur(fs[1].gewinn)} Gewinn als Freiberufler wären das rund ${H.eur(H.M.vorauszahlung(fs[1].r.est).quartal)} je Quartal. Gleichzeitig ist die Nachzahlung für das abgelaufene Jahr fällig. Planen Sie deshalb früh Rücklagen ein, statt auf den Bescheid zu warten.` },
      { q: 'Kann ich die Vorauszahlungen senken, wenn mein Gewinn einbricht?', a: `Ja. Stellen Sie beim Finanzamt einen formlosen Antrag auf Herabsetzung und belegen Sie den voraussichtlichen Gewinn, etwa mit einer aktuellen Einnahmenüberschussrechnung und Auftragslage. Das Finanzamt kann die Vorauszahlungen nach § 37 Abs. 3 EStG an die voraussichtliche Steuer anpassen. Fällt der Betrag unter ${H.eur(w.vorauszahlung.min_jahr)} im Jahr oder ${H.eur(w.vorauszahlung.min_termin)} je Termin, wird gar keine Vorauszahlung festgesetzt.` },
      { q: 'Zählt die Umsatzsteuer zu den Abgaben, die der Rechner abzieht?', a: `Nein. Der Rechner geht vom Gewinn aus, also von Einnahmen ohne Umsatzsteuer abzüglich Ausgaben ohne Vorsteuer. Die Umsatzsteuer, die Sie Kunden in Rechnung stellen, gehört dem Finanzamt und wird nach Abzug der Vorsteuer weitergeleitet. Als Kleinunternehmer stellen Sie gar keine in Rechnung. Legen Sie die vereinnahmte Umsatzsteuer getrennt zurück, damit sie nicht im Monatsbudget verschwindet.` },
      { q: 'Was zahle ich als Selbstständiger mit sehr kleinem Gewinn an Krankenversicherung?', a: `Freiwillig gesetzlich Versicherte zahlen mindestens auf die Mindestbemessungsgrundlage von ${H.eur(w.kv.mindest_monat, 2)} im Monat, auch wenn der Gewinn darunter liegt. Ohne Krankengeld und mit durchschnittlichem Zusatzbeitrag sind das 2026 rund ${H.eur(H.M.kvFreiwillig(0).kv + H.M.kvFreiwillig(0).pv, 2)} im Monat für Kranken- und Pflegeversicherung zusammen, kinderlos gerechnet. Künstler und Publizisten über die Künstlersozialkasse zahlen dagegen nur die Hälfte auf ihr tatsächliches Einkommen.` },
    ];
  },
  body: (H) => {
    const w = H.M.J(2026); const v = H.M.J(2027); const fs = faelle(H); const rv = H.M.rvEckwerte(2026);
    const kvMin = H.M.kvFreiwillig(0); const vz = H.M.vorauszahlung(fs[1].r.est);
    return `
<h2>Steuern Selbstständige: was der Rechner Zeile für Zeile zeigt</h2>
<p>Angestellte sehen auf ihrer Lohnabrechnung, was abgezogen wird. Selbstständige sehen das nirgends. Der Gewinn landet vollständig auf dem Konto, und erst Monate später kommen Steuerbescheid, Beitragsbescheid der Krankenkasse und Vorauszahlungen. Der Rechner oben ordnet diese Posten in einer Reihenfolge, die der Rechtslage folgt: Zuerst die Sozialbeiträge, weil sie das zu versteuernde Einkommen mindern. Dann die Einkommensteuer nach Tarif. Dann die Gewerbesteuer mit ihrer Anrechnung. Zum Schluss Solidaritätszuschlag und Kirchensteuer, die an der Einkommensteuer hängen.</p>
<p>Ausgangspunkt ist immer der Jahresgewinn, wie ihn die ${H.a('einnahmenueberschussrechnung', 'Einnahmenüberschussrechnung')} ermittelt: Betriebseinnahmen minus Betriebsausgaben, ohne Umsatzsteuer. Wer noch keinen Jahresabschluss hat, nimmt eine ehrliche Schätzung. Für Abschreibungen auf Laptop, Möbel oder Auto finden Sie Werte in der ${H.a('afa-tabelle', 'AfA-Tabelle')}, kleine Anschaffungen behandelt die Seite zu ${H.a('gwg', 'geringwertigen Wirtschaftsgütern')}.</p>

<h2>Einkommensteuer: Grundfreibetrag und Tarif nach § 32a EStG</h2>
<p>Neben der Krankenversicherung ist die Einkommensteuer meist der größte Posten. Der Tarif steht in ${H.src('estg32a')}. Bis zum Grundfreibetrag von ${H.eur(w.est.gfb)} zahlen Sie nichts. Danach beginnt die erste Progressionszone mit einem Grenzsteuersatz von ${H.pct(H.M.grenzsteuersatz(w.est.gfb), 0)}, die bis ${H.eur(w.est.z1)} steil ansteigt. In der zweiten Zone bis ${H.eur(w.est.z2)} wächst der Satz langsamer auf ${H.pct(w.est.m3, 0)}. Von dort bis ${H.eur(w.est.z3)} gilt ein fester Grenzsteuersatz von ${H.pct(w.est.m3, 0)}, darüber der sogenannte Reichensteuersatz von ${H.pct(w.est.m4, 0)}.</p>
<p>Wichtig ist der Unterschied zwischen Grenz- und Durchschnittssteuersatz. Der Grenzsteuersatz sagt, was der nächste verdiente Euro kostet. Der Durchschnittssatz ist viel niedriger, weil die ersten Euro steuerfrei oder gering besteuert sind. Im Beispiel eines Freiberuflers (ohne Gewerbesteuer) mit ${H.eur(fs[1].gewinn)} Gewinn liegt der Grenzsteuersatz bei ${H.pct(fs[1].r.grenzsatz, 0)}, die Einkommensteuer beträgt aber nur ${H.eur(fs[1].r.est)}. Ein Gewerbetreibender mit demselben Gewinn zahlt bei 400 % Hebesatz fast gleich viel, nur aufgeteilt in Einkommen- und Gewerbesteuer.</p>
<h3>Vom Gewinn zum zu versteuernden Einkommen</h3>
<p>Der Rechner zieht vom Gewinn die abziehbaren Vorsorgeaufwendungen nach ${H.src('estg10')} ab: Beiträge zur Basis-Krankenversicherung, zur Pflegeversicherung und zur Rentenversicherung bis zum Höchstbetrag von ${H.eur(w.altersvorsorge_hoechst)}, dazu den Sonderausgaben-Pauschbetrag von ${H.eur(w.sonderausgaben_pauschbetrag)}. Mit Anspruch auf Krankengeld bleibt der Anteil von ${H.pct(w.kv_krankengeld_nicht_abziehbar, 0)} der KV-Beiträge außen vor. Weitere Abzüge wie Spenden, Kinderfreibeträge oder Verluste aus anderen Einkunftsarten kennt der Rechner nicht. Verheiratete, deren Partner kein eigenes Einkommen hat, wählen das Splittingverfahren: Dann wird die Steuer auf das halbe Einkommen berechnet und verdoppelt.</p>

<h2>Solidaritätszuschlag und Kirchensteuer</h2>
<p>Der Solidaritätszuschlag beträgt ${H.pct(w.soli.satz, 1)} der Einkommensteuer, fällt aber nach ${H.src('solzg3')} erst an, wenn die Einkommensteuer ${H.eur(w.soli.freigrenze)} übersteigt (bei Zusammenveranlagung ${H.eur(w.soli.freigrenze_split)}). Oberhalb der Freigrenze steigt er in einer Milderungszone mit ${H.pct(w.soli.milderung, 1)} des übersteigenden Betrags, bis er die vollen ${H.pct(w.soli.satz, 1)} erreicht. Für die meisten Selbstständigen bleibt er damit bei null. Gemessen wird die Einkommensteuer nach Abzug der Gewerbesteuer-Anrechnung.</p>
<p>Die Kirchensteuer beträgt 8 % der Einkommensteuer in Bayern und Baden-Württemberg, 9 % in den übrigen Ländern, und nur für Kirchenmitglieder. Eine Besonderheit für Gewerbetreibende: Für die Kirchensteuer wird die Einkommensteuer ohne die Anrechnung der Gewerbesteuer zugrunde gelegt. Der Rechner bildet das ab.</p>

<h2 id="gewerbesteuer">Gewerbesteuer und Anrechnung nach § 35 EStG</h2>
<p>Gewerbesteuer zahlen nur Gewerbetreibende, also etwa Händler, Handwerker, Agenturen oder viele IT-Dienstleister ohne Katalogberuf. ${H.a('freiberufler', 'Freiberufler')} nach § 18 EStG sind befreit. Der Gewinn wird auf volle hundert Euro abgerundet, der Freibetrag von ${H.eur(w.gewst.freibetrag)} abgezogen und der Rest mit der Messzahl von ${H.pct(w.gewst.messzahl, 1)} multipliziert (${H.src('gewstg11')}). Den Messbetrag multipliziert die Gemeinde mit ihrem Hebesatz, der mindestens ${H.num(w.gewst.hebesatz_min)} % beträgt.</p>
<p>Ein Großteil davon kommt über ${H.src('estg35')} zurück: Die Einkommensteuer ermäßigt sich um das ${H.num(w.gewst.anrechnung_faktor, 1)}-fache des Messbetrags, höchstens um die tatsächlich gezahlte Gewerbesteuer und höchstens um die anteilige Einkommensteuer. Bei einem Hebesatz bis etwa ${H.num(w.gewst.anrechnung_faktor * 100)} % ist die Gewerbesteuer daher meist neutral, darüber bleibt ein Rest. Reicht die Einkommensteuer nicht für die volle Anrechnung, etwa wegen eines kleinen Einkommens, verfällt der Überhang. Hinzurechnungen nach § 8 GewStG, etwa für hohe Mieten oder Zinsen, rechnet der Rechner nicht.</p>

<h2>Kranken- und Pflegeversicherung: freiwillig und mit Mindestbemessung</h2>
<p>Selbstständige in der gesetzlichen Krankenversicherung sind meist freiwillig versichert und tragen den Beitrag vollständig allein. Bemessen wird er nach ${H.src('sgb5_240')} auf den Gewinn, mindestens auf ${H.eur(w.kv.mindest_monat, 2)} und höchstens auf die Beitragsbemessungsgrenze von ${H.eur(w.bbg_kv_monat, 2)} im Monat. Ohne Krankengeld gilt der ermäßigte Satz von ${H.pct(w.kv.ermaessigt, 1)}, mit Krankengeld der allgemeine Satz von ${H.pct(w.kv.allgemein, 1)}, jeweils plus Zusatzbeitrag der Kasse (Durchschnitt ${H.pct(w.kv.zusatz_durchschnitt, 1)}). Die Pflegeversicherung kostet ${H.pct(w.pv.satz, 1)}, Kinderlose ab 23 Jahren zahlen ${H.pct(w.pv.kinderlos_zuschlag, 1)} mehr, Eltern ab dem zweiten Kind unter 25 weniger.</p>
<p>Wer wenig verdient, zahlt deshalb relativ viel: Der Mindestbeitrag liegt ohne Krankengeld bei rund ${H.eur(kvMin.kv + kvMin.pv, 2)} im Monat für KV und PV. Die Kasse setzt den Beitrag zunächst vorläufig fest und rechnet nach dem Steuerbescheid endgültig ab. Privat Versicherte tragen im Rechner ihren Monatsbeitrag selbst ein.</p>

<h2>Rentenversicherung nur bei Pflicht, und die Künstlersozialkasse</h2>
<p>Eine allgemeine Rentenversicherungspflicht für alle Selbstständigen gibt es nicht. Sie wird diskutiert, ist aber kein Gesetz. Pflichtversichert sind nach ${H.src('sgb6_2')} bestimmte Gruppen: selbstständige Lehrer und Erzieher ohne versicherungspflichtigen Arbeitnehmer, Pflegepersonen, Hebammen, in die Handwerksrolle eingetragene Handwerker und Selbstständige, die dauerhaft im Wesentlichen für nur einen Auftraggeber arbeiten. Sie zahlen ${H.pct(w.rv.satz, 1)}, als Regelbeitrag 2026 ${H.eur(rv.regel, 2)} im Monat, in den ersten drei Kalenderjahren auf Antrag die Hälfte (${H.eur(rv.halb, 2)}) oder einkommensgerecht zwischen ${H.eur(rv.mindest, 2)} und ${H.eur(rv.hoechst, 2)}. Details und den Beitragsrechner finden Sie unter ${H.a('rentenversicherung', 'Rentenversicherung für Selbstständige')}. Wer faktisch wie ein Angestellter arbeitet, sollte zusätzlich das Thema ${H.a('scheinselbststaendigkeit', 'Scheinselbstständigkeit')} prüfen.</p>
<p>Künstler und Publizisten sind über die ${H.a('kuenstlersozialkasse', 'Künstlersozialkasse')} versichert. Sie zahlen nur die Hälfte der Beiträge zu Renten-, Kranken- und Pflegeversicherung (den Kinderlosenzuschlag allein), den Rest finanzieren Bund und Auftraggeber über die Künstlersozialabgabe von ${H.pct(w.ksk.abgabe, 1)} (${H.src('ksk2026')}). Bemessen wird das voraussichtliche Jahreseinkommen, das Sie der KSK vorab melden. Im Rechner wählen Sie dafür die Option KSK.</p>

<h2>Drei Beispiele: so viel bleibt bei ${fs.map((x) => H.eur(x.gewinn)).join(", ")}</h2>
<p>Die Tabelle zeigt drei typische Fälle, gerechnet mit demselben Motor wie der Rechner oben. Der erste Fall ist ein kleiner Gewerbebetrieb in einer Gemeinde mit ${H.num(fs[0].hebesatz)} % Hebesatz, der zweite eine Freiberuflerin, der dritte ein gut laufender Gewerbebetrieb in einer Stadt mit ${H.num(fs[2].hebesatz)} %.</p>
${beispielTabelle(H)}
<p>Drei Dinge fallen auf. Erstens wird die Gewerbesteuer im ersten Fall vollständig angerechnet (${H.eur(fs[0].r.gewstAnrechnung)} von ${H.eur(fs[0].r.gewst)}), im dritten bleibt wegen des hohen Hebesatzes ein Rest von ${H.eur(fs[2].r.gewstNetto)}. Zweitens sind die Sozialbeiträge bei kleinem Gewinn oft höher als die Steuer: Bei ${H.eur(fs[0].gewinn)} stehen ${H.eur(fs[0].r.sozial)} Beiträge nur ${H.eur(fs[0].r.steuern)} Steuern gegenüber. Drittens bremst die Beitragsbemessungsgrenze die Krankenversicherung bei hohem Gewinn: Bei ${H.eur(fs[2].gewinn)} sind es ${H.eur(fs[2].r.kv)}, kaum mehr als bei ${H.eur(fs[1].gewinn)}. Ihren eigenen Fall stellen Sie oben ein, mit Kirchensteuer, Kindern, Splitting oder Rentenversicherungspflicht.</p>

<h2 id="vorauszahlung">Einkommensteuer-Vorauszahlung nach § 37 EStG</h2>
<p>Selbstständige zahlen die Einkommensteuer nicht erst nach dem Bescheid, sondern laufend. ${H.src('estg37')} legt vier Termine fest: 10. März, 10. Juni, 10. September und 10. Dezember. Das Finanzamt setzt die Vorauszahlungen per Bescheid fest, in der Regel auf Basis der Steuer aus der letzten Veranlagung. Es kann sie bis zum Ablauf des 15. Kalendermonats nach dem Jahr an die voraussichtliche Steuer anpassen. Festgesetzt wird nur, wenn mindestens ${H.eur(w.vorauszahlung.min_jahr)} im Jahr und ${H.eur(w.vorauszahlung.min_termin)} je Termin zusammenkommen. Solidaritätszuschlag und Kirchensteuer werden mit vorausgezahlt.</p>
<h3>Das erste gute Jahr: die doppelte Belastung</h3>
<p>Im Gründungsjahr gibt es meist noch keine Vorauszahlungen, weil keine Veranlagung als Selbstständiger vorliegt. Das fühlt sich gut an und ist eine Falle. Angenommen, die Freiberuflerin aus dem Beispiel verdient im ersten vollen Jahr ${H.eur(fs[1].gewinn)}. Mit dem Bescheid für dieses Jahr kommt die Nachzahlung von ${H.eur(fs[1].r.est)}. Gleichzeitig setzt das Finanzamt Vorauszahlungen von ${H.eur(vz.quartal)} je Quartal für das laufende Jahr fest und kann bereits verstrichene Termine über eine erhöhte letzte Vorauszahlung nachholen, zahlbar einen Monat nach Bekanntgabe. Innerhalb weniger Monate werden damit Steuern für fast zwei Jahre fällig. Wer ab dem ersten Monat rund ${H.pct(fs[1].r.steuern / fs[1].gewinn, 0)} des Gewinns für die Steuer zurücklegt, übersteht diesen Moment ohne Kredit.</p>
<p>Steigt Ihr Gewinn deutlich, melden Sie das besser selbst und lassen die Vorauszahlungen erhöhen. Bricht er ein, beantragen Sie die Herabsetzung mit Belegen. Die Abgabe der ${H.a('steuererklaerung', 'Steuererklärung')} gleicht am Ende alles aus: zu viel gezahlte Vorauszahlungen werden erstattet, zu wenig wird nachgefordert.</p>

<h2>Umsatzsteuer in Kürze: kein Kostenfaktor, aber Liquidität</h2>
<p>Die Umsatzsteuer taucht im Rechner bewusst nicht auf. Sie belastet den Endkunden, nicht Sie: Sie schlagen ${H.pct(w.ust.regel, 0)} (ermäßigt ${H.pct(w.ust.ermaessigt, 0)}) auf Ihre Rechnungen auf, ziehen die ${H.a('vorsteuerabzug', 'Vorsteuer')} aus Ihren Einkäufen ab und überweisen die Differenz. Gemeldet wird das in der ${H.a('umsatzsteuervoranmeldung', 'Umsatzsteuer-Voranmeldung')} bis zum 10. des Folgemonats, vierteljährlich oder bei mehr als ${H.eur(w.ustva.monatlich_ab)} Steuer im Vorjahr monatlich (${H.src('ustg18')}), dazu einmal jährlich die ${H.a('umsatzsteuererklaerung', 'Umsatzsteuererklärung')}.</p>
<p>Als Kleinunternehmer nach ${H.src('ustg19')} stellen Sie keine Umsatzsteuer in Rechnung, wenn der Umsatz im Vorjahr höchstens ${H.eur(w.kleinunternehmer.vorjahr)} betrug und im laufenden Jahr ${H.eur(w.kleinunternehmer.laufend)} nicht übersteigt. Dafür entfällt der Vorsteuerabzug. Wann sich das lohnt, zeigt die Seite zur ${H.a('kleinunternehmerregelung', 'Kleinunternehmerregelung')}, die Pflichtangaben stehen bei der ${H.a('rechnung-kleinunternehmer', 'Rechnung als Kleinunternehmer')}. Weitere Spezialfälle: die ${H.a('ist-versteuerung', 'Ist-Versteuerung')} für die Zahlung nach Geldeingang, die ${H.a('umsatzsteuer-id', 'Umsatzsteuer-ID')} für Geschäfte in der EU und das ${H.a('reverse-charge', 'Reverse-Charge-Verfahren')} bei Leistungen ausländischer Anbieter.</p>

<h2>Jahreskalender: alle Fristen im Überblick</h2>
<p>Die folgende Übersicht gilt für 2027 und fasst Einkommensteuer, Umsatzsteuer und Erklärungen zusammen. Fällt ein Termin auf ein Wochenende oder einen Feiertag, verschiebt er sich auf den nächsten Werktag. Gewerbesteuer-Vorauszahlungen setzt die Gemeinde mit eigenem Bescheid und eigenen Terminen fest, die Krankenkasse bucht ihren Beitrag monatlich ab.</p>
${kalender(H, 2027)}
<p>Wer seine Erklärung zu spät abgibt, riskiert einen Verspätungszuschlag von ${H.pct(w.verspaetung.satz_monat, 2)} der festgesetzten Steuer abzüglich Vorauszahlungen je angefangenem Monat, mindestens ${H.eur(w.verspaetung.min_monat)} pro Monat. Für das Veranlagungsjahr ${w.fristen.veranlagungsjahr} lief die Frist ohne Berater am ${H.date(w.fristen.ohne_berater)} ab; mit Berater endet sie am ${H.date(w.fristen.mit_berater)}.</p>

<h2>Was sich 2027 ändert</h2>
<p>Für 2027 sind die Sozialversicherungswerte veröffentlicht und im Rechner bereits hinterlegt (Jahr umstellen). Die Rechengrößen hat das Kabinett am 7. Oktober 2026 beschlossen (${H.src('bmasRg2027')}), der Bundesrat hat am 20. November 2026 zugestimmt (${H.src('drvRg2027')}); sie gelten ab 1. Januar 2027. Die neue Geringfügigkeitsgrenze folgt aus dem höheren Mindestlohn, die Künstlersozialabgabe von ${H.pct(v.ksk.abgabe, 1)} aus der Verordnung für 2027 (${H.src('ksk2027')}).</p>
${aenderungen(H)}
<p>Daneben gibt es Vorhaben, die noch kein Gesetz sind und die der Rechner deshalb nicht rechnet. Ein neuer Einkommensteuertarif für 2027 liegt als Entwurf vor, mit einem Grundfreibetrag von ${H.eur(H.P.entwurf.est_gfb_2027)}. Ein höherer Kinderlosenzuschlag in der Pflegeversicherung von ${H.pct(H.P.entwurf.pv_kinderlos_2027, 1)} ist ebenfalls nur ein Entwurf. Bei der Umsatzsteuer endet dagegen eine Übergangsregel: Neugründer geben ab 2027 im Gründungsjahr und im Folgejahr wieder monatlich Voranmeldungen ab.</p>

<h2>Was dieser Rechner anders macht</h2>
<ul>
<li><strong>Ein Motor für alles.</strong> Einkommensteuer, Soli, Kirchensteuer, Gewerbesteuer mit Anrechnung, Kranken-, Pflege- und Rentenversicherung sowie die Künstlersozialkasse greifen ineinander: Die Beiträge mindern die Steuer, die Gewerbesteuer mindert die Einkommensteuer, der Soli hängt an der Einkommensteuer nach Anrechnung. Getrennte Rechner übersehen diese Wechselwirkungen.</li>
<li><strong>2027 schon da.</strong> Die bereits veröffentlichten Werte für 2027 sind hinterlegt, Entwürfe werden genannt, aber nie gerechnet.</li>
<li><strong>Auf Englisch.</strong> Die gleiche Rechnung gibt es für internationale Selbstständige in englischer Sprache, mit den deutschen Fachbegriffen.</li>
<li><strong>Quellen offen.</strong> Jeder Wert verweist auf Gesetz oder amtliche Veröffentlichung. Wie gerechnet wird, steht unter ${H.a('method', 'Methode und Quellen')}.</li>
</ul>
<p>Der Rechner ersetzt keine Beratung. In Grenzfällen, etwa bei der Abgrenzung von Gewerbe und freiem Beruf, entscheidet das Finanzamt, und ein Steuerberater hilft bei der Einordnung.</p>

<h2>Alle Themen für Selbstständige</h2>
<ul>
<li>${H.a('steuererklaerung', 'Steuererklärung für Selbstständige')}: Anlagen, Fristen und Verspätungszuschlag.</li>
<li>${H.a('einnahmenueberschussrechnung', 'Einnahmenüberschussrechnung')}: Gewinn nach Zufluss und Abfluss ermitteln.</li>
<li>${H.a('freiberufler', 'Freiberufler und Steuern')}: wer als freier Beruf gilt und was das spart.</li>
<li>${H.a('kleinunternehmerregelung', 'Kleinunternehmerregelung')}: Grenzen und Wechsel.</li>
<li>${H.a('rechnung-kleinunternehmer', 'Rechnung als Kleinunternehmer')}: Pflichtangaben und Hinweis.</li>
<li>${H.a('umsatzsteuer-id', 'Umsatzsteuer-ID beantragen')}: wann Sie sie brauchen.</li>
<li>${H.a('umsatzsteuervoranmeldung', 'Umsatzsteuer-Voranmeldung')}: Zahllast und Rhythmus.</li>
<li>${H.a('umsatzsteuererklaerung', 'Umsatzsteuererklärung')}: der jährliche Abschluss.</li>
<li>${H.a('ist-versteuerung', 'Ist-Versteuerung')}: Umsatzsteuer erst nach Zahlungseingang.</li>
<li>${H.a('vorsteuerabzug', 'Vorsteuerabzug')}: welche Rechnungen zählen.</li>
<li>${H.a('reverse-charge', 'Reverse Charge')}: wenn der Kunde die Steuer schuldet.</li>
<li>${H.a('kuenstlersozialkasse', 'Künstlersozialkasse')}: halbe Beiträge für Kreative.</li>
<li>${H.a('rentenversicherung', 'Rentenversicherung für Selbstständige')}: Pflicht, Beitrag, Befreiung.</li>
<li>${H.a('scheinselbststaendigkeit', 'Scheinselbstständigkeit')}: Kriterien und Folgen.</li>
<li>${H.a('afa-tabelle', 'AfA-Tabelle')}: Nutzungsdauern und Abschreibung.</li>
<li>${H.a('gwg', 'Geringwertige Wirtschaftsgüter')}: sofort absetzen oder Sammelposten.</li>
<li>${H.a('iab', 'Investitionsabzugsbetrag')}: Abschreibung vorziehen nach § 7g EStG.</li>
<li>${H.a('fahrtenbuch', 'Fahrtenbuch oder 1-%-Regel')}: Privatnutzung des Firmenwagens.</li>
</ul>`;
  },
};

const en: PageText = {
  slug: '',
  nav: 'Home',
  card: 'Every tax and contribution of the self-employed in Germany in one calculator, with prepayments and 2027 values.',
  title: 'Self-employed taxes in Germany 2026: rates, prepayments',
  description: 'Self-employed taxes in Germany 2026: income tax, solidarity surcharge, trade tax with credit, health, care and pension insurance in one calculator, in English.',
  h1: 'Self-employed taxes in Germany 2026: what you keep from your profit',
  intro: 'Enter your annual profit to see the self-employed taxes in Germany you owe (income tax, solidarity surcharge, church tax, trade tax after the credit), plus health, long-term care and pension insurance, your quarterly prepayment and what is left each month.',
  resume: (H) => {
    const w = H.M.J(2026); const r = faelle(H)[1].r;
    return `Self-employed people in Germany pay income tax (Einkommensteuer) under s. 32a EStG on their profit minus deductible insurance contributions. In 2026 the first ${H.eur(w.est.gfb)} are tax-free (Grundfreibetrag); above that the marginal rate rises from ${H.pct(H.M.grenzsteuersatz(w.est.gfb), 0)} to ${H.pct(w.est.m3, 0)}, and to ${H.pct(w.est.m4, 0)} from ${H.eur(w.est.z3 + 1)}. The solidarity surcharge only applies once income tax exceeds ${H.eur(w.soli.freigrenze)}. Traders (Gewerbetreibende) pay trade tax on profit above ${H.eur(w.gewst.freibetrag)}, largely credited against income tax at ${H.num(w.gewst.anrechnung_faktor, 1)} times the base amount under s. 35 EStG. Liberal professionals (Freiberufler) pay none. On top come voluntary statutory health and care insurance, paid in full by the self-employed person on at least ${H.eur(w.kv.mindest_monat, 2)} a month, and pension insurance only where compulsory or through the artists' fund (KSK). A freelancer with ${H.eur(FAELLE[1].gewinn)} profit keeps about ${H.eur(r.nettoMonat)} a month. Income tax is prepaid on 10 March, June, September and December.`;
  },
  faqs: (H) => {
    const w = H.M.J(2026); const fs = faelle(H);
    return [
      { q: 'Why does the calculator deduct health insurance before computing income tax?', a: `Because basic health insurance and long-term care contributions are deductible special expenses under s. 10 EStG. They reduce taxable income before the tax schedule applies. With ${H.eur(fs[0].gewinn)} profit, taxable income falls to ${H.eur(fs[0].r.zve)}. If you opt for sick pay (Krankengeld), the ${H.pct(w.kv_krankengeld_nicht_abziehbar, 0)} share of contributions attributable to it is not deductible, and the calculator reflects that automatically.` },
      { q: 'Does trade tax really cost a trader anything in the end?', a: `Up to a municipal multiplier of roughly ${H.num(w.gewst.anrechnung_faktor * 100)} % it usually costs little, because s. 35 EStG reduces income tax by ${H.num(w.gewst.anrechnung_faktor, 1)} times the base amount. Above that a remainder stays with you. In the ${H.eur(fs[2].gewinn)} example at ${H.num(fs[2].hebesatz)} %, ${H.eur(fs[2].r.gewstNetto)} of the ${H.eur(fs[2].r.gewst)} trade tax is a genuine extra cost. The credit does not reduce church tax.` },
      { q: 'How large is the first prepayment after a strong first year?', a: `The tax office (Finanzamt) sets it with your first assessment, based on the income tax assessed there and split over four dates. A freelancer with ${H.eur(fs[1].gewinn)} profit would pay about ${H.eur(H.M.vorauszahlung(fs[1].r.est).quartal)} per quarter. The balance for the past year falls due at the same time, so build a reserve from the first month instead of waiting for the letter.` },
      { q: 'Can I lower my prepayments if my profit drops?', a: `Yes. Send the Finanzamt an informal request to reduce them and back it up with a current profit estimate, for example an up-to-date cash-basis statement and your order book. Under s. 37(3) EStG the office can adjust prepayments to the expected tax. If the amount drops below ${H.eur(w.vorauszahlung.min_jahr)} a year or ${H.eur(w.vorauszahlung.min_termin)} per date, no prepayment is set at all.` },
      { q: 'Is VAT one of the charges the calculator deducts?', a: `No. The calculator starts from profit, meaning income without VAT minus expenses without input VAT. The VAT you charge clients belongs to the Finanzamt and is passed on after deducting input VAT. As a small business (Kleinunternehmer) you charge none at all. Keep collected VAT in a separate account so it never ends up in your monthly budget by mistake.` },
      { q: 'What health insurance do I pay on a very small profit?', a: `Voluntary members of statutory health insurance pay on at least the minimum base of ${H.eur(w.kv.mindest_monat, 2)} a month, even if their profit is lower. Without sick pay and with the average supplementary rate, that comes to about ${H.eur(H.M.kvFreiwillig(0).kv + H.M.kvFreiwillig(0).pv, 2)} a month for health and care insurance together in 2026, assuming no children. Artists and writers insured through the KSK pay only half, on their actual income.` },
    ];
  },
  body: (H) => {
    const w = H.M.J(2026); const v = H.M.J(2027); const fs = faelle(H); const rv = H.M.rvEckwerte(2026);
    const kvMin = H.M.kvFreiwillig(0); const vz = H.M.vorauszahlung(fs[1].r.est);
    return `
<h2>Self-employed taxes in Germany: what each line of the calculator means</h2>
<p>Employees see every deduction on their payslip. If you work for yourself, nobody shows you that picture. Your whole profit lands in your account, and months later the tax assessment, the health insurer's contribution notice and the prepayment demands arrive. The calculator above puts these items in the order the law applies them. Social contributions come first, because they reduce taxable income. Income tax follows, then trade tax with its credit, and finally the solidarity surcharge and church tax, which are both computed from income tax.</p>
<p>The starting point is always your annual profit as shown in your ${H.a('einnahmenueberschussrechnung', 'cash-basis accounts (EÜR)')}: business income minus business expenses, both without VAT. If you have not closed your books yet, use an honest estimate. Depreciation periods for laptops, furniture or cars are listed in the ${H.a('afa-tabelle', 'depreciation table')}, and small purchases are covered on the page on ${H.a('gwg', 'low-value assets')}.</p>

<h2>Income tax: the basic allowance and the s. 32a schedule</h2>
<p>Next to health insurance, income tax (<em>Einkommensteuer</em>) is usually the largest item. The schedule is set out in ${H.src('estg32a')}. Nothing is due up to the basic allowance (<em>Grundfreibetrag</em>) of ${H.eur(w.est.gfb)}. The first progressive band then starts at a marginal rate of ${H.pct(H.M.grenzsteuersatz(w.est.gfb), 0)} and climbs steeply up to ${H.eur(w.est.z1)}. In the second band, up to ${H.eur(w.est.z2)}, the rate rises more gently to ${H.pct(w.est.m3, 0)}. From there to ${H.eur(w.est.z3)} a flat marginal rate of ${H.pct(w.est.m3, 0)} applies, and above that the top rate of ${H.pct(w.est.m4, 0)}.</p>
<p>Keep marginal and average rates apart. The marginal rate tells you what the next euro you earn costs. The average rate is much lower because the first euros are tax-free or lightly taxed. In the ${H.eur(fs[1].gewinn)} example the marginal rate is ${H.pct(fs[1].r.grenzsatz, 0)}, yet income tax comes to only ${H.eur(fs[1].r.est)}.</p>
<h3>From profit to taxable income</h3>
<p>The calculator deducts the insurance contributions allowed by ${H.src('estg10')}: basic health insurance, long-term care insurance and pension contributions up to the cap of ${H.eur(w.altersvorsorge_hoechst)}, plus the flat special-expenses allowance of ${H.eur(w.sonderausgaben_pauschbetrag)}. If you are entitled to sick pay, the ${H.pct(w.kv_krankengeld_nicht_abziehbar, 0)} share of health contributions linked to it is left out. Other deductions such as donations, child allowances or losses from other income are not modelled. Married couples where one partner has no income of their own can choose income splitting (<em>Splitting</em>): tax is computed on half the joint income and then doubled.</p>

<h2>Solidarity surcharge and church tax</h2>
<p>The solidarity surcharge (<em>Solidaritätszuschlag</em>) is ${H.pct(w.soli.satz, 1)} of income tax, but under ${H.src('solzg3')} it only applies once income tax exceeds ${H.eur(w.soli.freigrenze)} (${H.eur(w.soli.freigrenze_split)} for joint filers). Above that threshold it phases in at ${H.pct(w.soli.milderung, 1)} of the excess until it reaches the full ${H.pct(w.soli.satz, 1)}. For most self-employed people it therefore stays at zero. The test uses income tax after the trade tax credit.</p>
<p>Church tax (<em>Kirchensteuer</em>) is 8 % of income tax in Bavaria and Baden-Württemberg and 9 % in the other states, and it applies only to registered church members. One detail for traders: church tax is computed on income tax before the trade tax credit, which the calculator follows.</p>

<h2 id="gewerbesteuer">Trade tax and the s. 35 credit</h2>
<p>Only traders pay trade tax (<em>Gewerbesteuer</em>): shops, craftspeople, agencies and many IT contractors whose work is not a listed profession. ${H.a('freiberufler', 'Liberal professionals')} under s. 18 EStG are exempt. Profit is rounded down to the nearest hundred euros, the allowance of ${H.eur(w.gewst.freibetrag)} is deducted, and the rest is multiplied by the base rate of ${H.pct(w.gewst.messzahl, 1)} (${H.src('gewstg11')}). The municipality then applies its multiplier (<em>Hebesatz</em>), which is at least ${H.num(w.gewst.hebesatz_min)} %.</p>
<p>Most of it comes back through ${H.src('estg35')}: income tax is reduced by ${H.num(w.gewst.anrechnung_faktor, 1)} times the base amount, capped at the trade tax actually paid and at the income tax attributable to the business. With a multiplier up to about ${H.num(w.gewst.anrechnung_faktor * 100)} % trade tax is therefore usually neutral, while above that a remainder sticks. If your income tax is too small to absorb the full credit, the excess is lost. Add-backs under s. 8 GewStG for large rents or interest are not modelled.</p>

<h2>Health and care insurance: voluntary, with a minimum base</h2>
<p>Self-employed members of statutory health insurance are usually voluntary members and pay the entire contribution themselves. Under ${H.src('sgb5_240')} it is assessed on profit, on at least ${H.eur(w.kv.mindest_monat, 2)} and at most on the ceiling of ${H.eur(w.bbg_kv_monat, 2)} a month. Without sick pay the reduced rate of ${H.pct(w.kv.ermaessigt, 1)} applies, with sick pay the general rate of ${H.pct(w.kv.allgemein, 1)}, each plus the insurer's supplementary rate (average ${H.pct(w.kv.zusatz_durchschnitt, 1)}). Long-term care insurance (<em>Pflegeversicherung</em>) costs ${H.pct(w.pv.satz, 1)}. Childless members aged 23 and over pay ${H.pct(w.pv.kinderlos_zuschlag, 1)} more, and parents with two or more children under 25 pay less.</p>
<p>Low earners therefore pay a relatively large share. The minimum without sick pay is about ${H.eur(kvMin.kv + kvMin.pv, 2)} a month for health and care combined. The insurer first sets a provisional contribution and settles it once your tax assessment is available. If you are privately insured, enter your monthly premium in the calculator.</p>

<h2>Pension insurance only where compulsory, and the artists' fund</h2>
<p>There is no general pension insurance obligation for the self-employed. One is under discussion but has not been enacted. Under ${H.src('sgb6_2')} specific groups are covered: self-employed teachers and educators without an insured employee, carers, midwives, craftspeople entered in the trades register, and anyone who works permanently and essentially for a single client. They pay ${H.pct(w.rv.satz, 1)}, as a standard contribution of ${H.eur(rv.regel, 2)} a month in 2026, half that (${H.eur(rv.halb, 2)}) on request during the first three calendar years, or an income-based amount between ${H.eur(rv.mindest, 2)} and ${H.eur(rv.hoechst, 2)}. The details and a contribution calculator are on the page on ${H.a('rentenversicherung', 'pension insurance for the self-employed')}. If you work much like an employee, also read about ${H.a('scheinselbststaendigkeit', 'false self-employment')}.</p>
<p>Artists and writers are insured through the ${H.a('kuenstlersozialkasse', 'artists’ social insurance fund (KSK)')}. They pay only half of the pension, health and care contributions (and the childless surcharge in full). The federal government and clients fund the rest, clients through the artists' social levy of ${H.pct(w.ksk.abgabe, 1)} (${H.src('ksk2026')}). Contributions are based on the expected annual income you report to the KSK in advance. Select the KSK option in the calculator for this case.</p>

<h2>Three worked examples: ${fs.map((x) => H.eur(x.gewinn)).join(", ")}</h2>
<p>The table shows three typical cases computed with the same engine as the calculator. The first is a small trade business in a municipality with a ${H.num(fs[0].hebesatz)} % multiplier, the second a freelancer in a liberal profession, the third a successful trader in a city with ${H.num(fs[2].hebesatz)} %.</p>
${beispielTabelle(H)}
<p>Three points stand out. First, trade tax is fully credited in the first case (${H.eur(fs[0].r.gewstAnrechnung)} of ${H.eur(fs[0].r.gewst)}), while the high multiplier in the third leaves ${H.eur(fs[2].r.gewstNetto)} uncovered. Second, on a small profit social contributions often exceed tax: at ${H.eur(fs[0].gewinn)}, ${H.eur(fs[0].r.sozial)} in contributions compare with ${H.eur(fs[0].r.steuern)} in taxes. Third, the contribution ceiling caps health insurance at high profits: at ${H.eur(fs[2].gewinn)} it is ${H.eur(fs[2].r.kv)}, little more than at ${H.eur(fs[1].gewinn)}. Set up your own case above, with church tax, children, splitting or compulsory pension insurance.</p>

<h2 id="vorauszahlung">Income tax prepayments under s. 37 EStG</h2>
<p>The self-employed do not wait for the assessment to pay income tax. ${H.src('estg37')} sets four dates: 10 March, 10 June, 10 September and 10 December. The Finanzamt sets the prepayments (<em>Vorauszahlungen</em>) by notice, normally based on the tax from your most recent assessment. It may adjust them to the expected tax until the end of the 15th calendar month after the year. They are only set if they reach at least ${H.eur(w.vorauszahlung.min_jahr)} a year and ${H.eur(w.vorauszahlung.min_termin)} per date. Solidarity surcharge and church tax are prepaid along with them.</p>
<h3>The first good year: paying twice</h3>
<p>In your first year there are usually no prepayments, since you have never been assessed as self-employed. That feels comfortable and is a trap. Suppose the freelancer from the example earns ${H.eur(fs[1].gewinn)} in her first full year. The assessment for that year brings a balance due of ${H.eur(fs[1].r.est)}. At the same time the Finanzamt sets prepayments of ${H.eur(vz.quartal)} per quarter for the current year and may catch up on dates already passed by raising the last prepayment, due one month after the notice. Within a few months, taxes for almost two years fall due. Setting aside roughly ${H.pct(fs[1].r.steuern / fs[1].gewinn, 0)} of profit from the first month gets you through without borrowing.</p>
<p>If your profit rises sharply, it is better to report it and have prepayments raised. If it falls, apply for a reduction with evidence. Your ${H.a('steuererklaerung', 'annual tax return')} settles everything in the end: overpaid prepayments are refunded, underpayments are collected.</p>

<h2>VAT in brief: not a cost, but a cash-flow item</h2>
<p>VAT (<em>Umsatzsteuer</em>) is deliberately left out of the calculator. It is borne by your customers, not by you. You add ${H.pct(w.ust.regel, 0)} (reduced rate ${H.pct(w.ust.ermaessigt, 0)}) to your invoices, deduct the ${H.a('vorsteuerabzug', 'input VAT')} on your purchases and pay over the difference. You report it in the ${H.a('umsatzsteuervoranmeldung', 'VAT advance return')} by the 10th of the following month, quarterly, or monthly if last year's VAT exceeded ${H.eur(w.ustva.monatlich_ab)} (${H.src('ustg18')}), plus an ${H.a('umsatzsteuererklaerung', 'annual VAT return')}.</p>
<p>As a small business under ${H.src('ustg19')} you charge no VAT if turnover was at most ${H.eur(w.kleinunternehmer.vorjahr)} last year and does not exceed ${H.eur(w.kleinunternehmer.laufend)} this year, but you cannot reclaim input VAT either. The page on the ${H.a('kleinunternehmerregelung', 'small-business VAT exemption')} shows when it pays off, and the ${H.a('rechnung-kleinunternehmer', 'small-business invoice')} page lists the mandatory details. Further special cases: ${H.a('ist-versteuerung', 'cash accounting for VAT')}, which lets you pay only once clients have paid, the ${H.a('umsatzsteuer-id', 'VAT ID number')} for EU business, and the ${H.a('reverse-charge', 'reverse charge')} on services from foreign suppliers.</p>

<h2>Annual calendar: every deadline at a glance</h2>
<p>This overview covers 2027 and combines income tax, VAT and annual returns. If a date falls on a weekend or public holiday, it moves to the next working day. The municipality sets trade tax prepayments with its own notice and dates, and your health insurer collects its contribution monthly.</p>
${kalender(H, 2027)}
<p>Filing late can trigger a late-filing surcharge of ${H.pct(w.verspaetung.satz_monat, 2)} of the assessed tax minus prepayments for each month or part month, at least ${H.eur(w.verspaetung.min_monat)} per month. For tax year ${w.fristen.veranlagungsjahr} the deadline without an adviser passed on ${H.date(w.fristen.ohne_berater)}; through an adviser it ends on ${H.date(w.fristen.mit_berater)}.</p>

<h2>What changes in 2027</h2>
<p>The social insurance figures for 2027 have been published and are already built into the calculator (switch the year). The federal cabinet adopted the reference values on 7 October 2026 (${H.src('bmasRg2027')}) and the Bundesrat approved them on 20 November 2026 (${H.src('drvRg2027')}); they apply from 1 January 2027. The new marginal-earnings threshold follows from the higher minimum wage, and the artists' social levy of ${H.pct(v.ksk.abgabe, 1)} from the 2027 ordinance (${H.src('ksk2027')}).</p>
${aenderungen(H)}
<p>Some plans are not law yet, so the calculator does not apply them. A new income tax schedule for 2027 exists only as a draft, with a basic allowance of ${H.eur(H.P.entwurf.est_gfb_2027)}. A higher childless surcharge in long-term care insurance of ${H.pct(H.P.entwurf.pv_kinderlos_2027, 1)} is also only a draft. In VAT, however, a transitional rule ends: from 2027 new businesses again file monthly advance returns in their founding year and the year after.</p>

<h2>What this calculator does differently</h2>
<ul>
<li><strong>One engine for everything.</strong> Income tax, solidarity surcharge, church tax, trade tax with its credit, health, care and pension insurance and the KSK interact: contributions reduce tax, trade tax reduces income tax, the surcharge depends on income tax after the credit. Separate calculators miss these links.</li>
<li><strong>2027 already included.</strong> Values already published for 2027 are built in. Drafts are mentioned but never used in the maths.</li>
<li><strong>In English.</strong> International freelancers get the same computation in English, with the German terms you will meet on official letters.</li>
<li><strong>Sources in the open.</strong> Every value points to the statute or official publication. How the maths works is explained under ${H.a('method', 'method and sources')}.</li>
</ul>
<p>The calculator is not tax advice. In borderline cases, such as whether your work counts as a trade or a liberal profession, the Finanzamt decides, and a tax adviser (<em>Steuerberater</em>) can help you classify it.</p>

<h2>All topics for the self-employed</h2>
<ul>
<li>${H.a('steuererklaerung', 'Tax return for the self-employed')}: forms, deadlines and late-filing surcharge.</li>
<li>${H.a('einnahmenueberschussrechnung', 'Cash-basis accounts (EÜR)')}: profit on a receipts basis.</li>
<li>${H.a('freiberufler', 'Freelancer taxes')}: who counts as a liberal profession and what it saves.</li>
<li>${H.a('kleinunternehmerregelung', 'Small-business VAT exemption')}: thresholds and switching.</li>
<li>${H.a('rechnung-kleinunternehmer', 'Small-business invoice')}: required details and wording.</li>
<li>${H.a('umsatzsteuer-id', 'VAT ID number')}: when you need one.</li>
<li>${H.a('umsatzsteuervoranmeldung', 'VAT advance return')}: amount due and filing rhythm.</li>
<li>${H.a('umsatzsteuererklaerung', 'Annual VAT return')}: the yearly wrap-up.</li>
<li>${H.a('ist-versteuerung', 'Cash accounting for VAT')}: pay VAT once clients pay.</li>
<li>${H.a('vorsteuerabzug', 'Input VAT deduction')}: which invoices count.</li>
<li>${H.a('reverse-charge', 'Reverse charge')}: when the customer owes the VAT.</li>
<li>${H.a('kuenstlersozialkasse', 'Artists’ social insurance (KSK)')}: half contributions for creatives.</li>
<li>${H.a('rentenversicherung', 'Pension insurance for the self-employed')}: obligation, contribution, exemption.</li>
<li>${H.a('scheinselbststaendigkeit', 'False self-employment')}: criteria and consequences.</li>
<li>${H.a('afa-tabelle', 'Depreciation table')}: useful lives and write-offs.</li>
<li>${H.a('gwg', 'Low-value assets')}: immediate write-off or pool.</li>
<li>${H.a('iab', 'Investment deduction (s. 7g)')}: bring depreciation forward.</li>
<li>${H.a('fahrtenbuch', 'Logbook or 1 % rule')}: private use of a business car.</li>
</ul>`;
  },
};

export const HOME: { de: PageText; en: PageText; sources: SourceKey[] } = {
  de, en,
  sources: ['estg32a', 'estg10', 'solzg3', 'gewstg11', 'estg35', 'estg37', 'sgb5_240', 'sgb11_55', 'sgb6_2', 'ksk2026', 'bmasRg2027', 'drvRg2027', 'ustg19', 'ustg18', 'ao149', 'dihkHebesatz'],
};
