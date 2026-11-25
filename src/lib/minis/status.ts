import { statusIndizien, STATUS_KRITERIEN } from '../engine';
import { T, type L, yesNoOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
const FRAGEN: Record<string, [string, string]> = {
  weisung: ['Bestimmt der Auftraggeber, wie, wann und wo Sie arbeiten?', 'Does the client decide how, when and where you work?'],
  eingliederung: ['Arbeiten Sie in seinem Team, mit seinem Material und E-Mail-Konto?', 'Do you work in their team, with their equipment and email account?'],
  einAuftraggeber: ['Kommen rund fünf Sechstel (über 80 %) Ihres Umsatzes von diesem einen Kunden?', 'Does about five sixths (over 80%) of your turnover come from this one client?'],
  keinRisiko: ['Werden Sie nach Stunden bezahlt, egal wie das Ergebnis ist?', 'Are you paid by the hour, whatever the result?'],
  keineMitarbeiter: ['Haben Sie eigene Angestellte?', 'Do you have employees of your own?'],
  keinAuftritt: ['Haben Sie eine eigene Website, Werbung oder andere Kunden?', 'Do you have your own website, marketing or other clients?'],
  festeZeiten: ['Haben Sie feste Arbeitszeiten oder Urlaub, der genehmigt wird?', 'Do you have fixed hours or holidays that need approval?'],
  gleicheArbeit: ['Machen Angestellte des Kunden dieselbe Arbeit?', 'Do the client’s employees do the same work?'],
};
// Positiv gefragt: « Ja » heißt hier kein Indiz (Wert 0), « Nein » ist das Indiz (Wert 1).
const UMGEKEHRT = new Set(['keineMitarbeiter', 'keinAuftritt']);
export default (l: L): MiniSpec => ({
  title: T(l, 'Scheinselbstständig? Die Indizien', 'False self-employment? The signs'),
  cta: T(l, 'Rentenversicherungspflicht prüfen', 'Check compulsory pension cover'),
  exemple: T(l, 'Beispiel eines Entwicklers bei einem Hauptkunden', 'Example of a developer with one main client'),
  inputs: STATUS_KRITERIEN.map((k, i) => ({ id: k, label: FRAGEN[k][l === 'en' ? 1 : 0], def: i < 3 || k === 'keineMitarbeiter' ? 1 : 0, options: UMGEKEHRT.has(k) ? [{ value: '1', label: l === 'en' ? 'No' : 'Nein' }, { value: '0', label: l === 'en' ? 'Yes' : 'Ja' }] : yesNoOpts(l), avance: i >= 4 })),
  run: (v) => {
    const s = statusIndizien(Object.fromEntries(STATUS_KRITERIEN.map((k) => [k, v[k] === 1])));
    const stufe = { gering: T(l, 'Gering', 'Low'), mittel: T(l, 'Mittel', 'Medium'), hoch: T(l, 'Hoch', 'High') }[s.stufe];
    return {
      head: [T(l, 'Risiko', 'Risk'), stufe],
      rows: [[T(l, 'Antworten, die für eine Anstellung sprechen', 'Answers pointing to employment'), T(l, `${s.zahl} von ${STATUS_KRITERIEN.length} Fragen`, `${s.zahl} of ${STATUS_KRITERIEN.length} questions`)]],
      note: s.stufe === 'gering' ? T(l, 'Entscheidend ist das Gesamtbild; Sicherheit gibt nur das Statusfeststellungsverfahren.', 'The overall picture decides; only the status procedure gives certainty.') : T(l, 'Statusfeststellung bei der Deutschen Rentenversicherung beantragen, bevor der Auftrag weiterläuft.', 'Apply for a status ruling at the German pension insurance before the contract continues.'),
    };
  },
});
