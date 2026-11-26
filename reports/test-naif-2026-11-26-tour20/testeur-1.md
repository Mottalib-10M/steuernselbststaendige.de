# Rapport du test naïf : Sandra, 45 ans, kiné à Hambourg (cas 06)

J'ai ouvert les 88 captures dans l'ordre. Je n'ai lu aucun code ni aucun autre fichier.

## 1. Concept

**Après 5 secondes (01-accueil-1).** Le titre « Steuern Selbstständige 2026: was vom Gewinn wirklich bleibt » répond mot pour mot à sa question. Le champ « Gewinn im Jahr » est visible sans faire défiler. « Das Ergebnis ändert sich, sobald Sie tippen » la rassure.

**Après 2 minutes.** Un calculateur pour indépendants, suivi d'un guide. Il y a un bouton pour son métier, « Hebamme, Physiotherapie ».

**Bénéfice concret.** « Bleibt Ihnen im Monat **2.355 €** » ; « Zurücklegen im Monat: **434 €** für das Finanzamt ». C'est exactement ce qu'elle cherchait.

## 2. « Tout le monde peut-il comprendre ? »

Oui pour le résultat, en partie pour le formulaire. Ça décroche à quatre endroits : l'intro dense ; environ 2 écrans de questions entre sa saisie et le résultat ; le texte sous le résultat (« § 32a EStG », « Vorsorgeaufwendungen ») ; « Einkommensteuer auf jeden zusätzlichen Euro: 29 Cent ».

## 3. Parcours écran par écran

| Capture | Ce qu'elle comprend | Où elle coince |
|---|---|---|
| 01-accueil-1 | Titre, champ, aide « nicht der Umsatz ». | Rien. |
| 01-accueil-suite1 | « Hebamme, Physiotherapie » repéré. | « Noch nichts gewählt: gerechnet wie Gewerbe » : il faut choisir. |
| 01-accueil-suite2 | Hamburg 470 dans la liste. | Doit-elle taper Hamburg ? |
| 01-accueil-suite3/4 | Exemple à 50.000 € lisible, « Beispiel » visible. | – |
| 01-accueil-suite5 à 8 | Liens, FAQ, auteur. | – |
| 01-replis | Listes Krankenversicherung, Kirchensteuer, Jahr. | « 9 % (die meisten Länder) » : Hambourg ? |
| 02-menu | Menu propre, « Rechner » en tête. | Rien pour les professions de santé. |
| 03 Kleinunternehmer | Elle comprend le test. | Ne dit pas que les soins sont exonérés. |
| 04 Rentenversicherung | « halber Regelbeitrag (für Gründer) » : 367,82 €. | Les kinés ne sont pas cités parmi les métiers obligés. |
| 05 USt-ID | Ne la concerne pas. | – |
| 06-1 | Défilé (dispositif), résultat 2.355 € visible en bas. | – |
| 06-suite1 | « Rentenversicherung ist für Sie Pflicht und schon eingerechnet… Keine Gewerbesteuer: Freier Beruf. » | – |
| 06-suite2 | « Halber Regelbeitrag: 368 € (Gründungsjahr und 3 Jahre danach) », inscription sous 3 mois. | Krankengeld « Nein » par défaut. |
| 06-suite3 | Gewinn 4.000 / ESt 434 / Gewerbesteuer 0 € (Freier Beruf) / KV-PV 844 / Rente 368 / 1.645 € (41 %). Encadré « Zurücklegen… Kranken- und Pflegebeiträge bucht die Versicherung ab, Rentenbeiträge die Deutsche Rentenversicherung… ». Moment clé réussi. | « 41 % » peut faire peur. |
| 06-suite4 | « Umsatzsteuer: keine auf Heilbehandlungen; auf Wellness und Verkauf schon. » | Paragraphe juridique ensuite inutile pour elle. |
| 06-replis | Vorauszahlung 1.301 € par trimestre, cohérent ; 3 options chiffrées (368 / 736 / 744 €). | « Nach Gewinn: 744 € » plus cher que le Regelbeitrag. |

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Champ Gewinn | oui | oui | essentiel | 5/5 |
| Bouton métier | oui | oui | décisif | 5/5 |
| Rentenpflicht + Beitrag | oui | oui | oui | 4/5 |
| Krankenversicherung / Zusatzbeitrag | oui | oui | oui | 4/5 |
| Krankengeld | oui | à moitié | enjeu non expliqué | 3/5 |
| Kinder / Kirchensteuer | oui | oui | moyen | 4/5 |
| Monat / Jahr | oui | oui | oui | 5/5 |
| Encadré « Zurücklegen » | oui | oui | oui | 5/5 |
| Details | oui | oui | oui | 4/5 |
| Menu et guides | oui | oui | faible pour son cas | 3/5 |

## 5. Enchaînement et navigation

Parcours principal fluide : le métier masque le Hebesatz et coche la Rente. Le résultat est à environ 2 écrans du champ. La page 04 ne cite pas les kinés.

## 6. Difficultés, par ordre d'importance

1. **06-suite3, encadré « Zurücklegen »** en une phrase longue. Reco : « Auf ein Extra-Konto: 434 € im Monat (Einkommensteuer) » puis « Kranken-, Pflege- und Rentenbeitrag (1.212 €) werden automatisch abgebucht. »
2. **06-suite2, Krankengeld « Nein » par défaut.** Texte : « Ohne Krankengeld bekommen Sie bei langer Krankheit nichts. Mit: etwas höherer Beitrag. »
3. **04 Rentenversicherung : kinés absents de la liste.** Texte : « Lehrer, Pflegepersonen, Physiotherapeuten, Hebammen, Handwerker… »
4. **03 Kleinunternehmer : rien sur l'exonération des soins.** Ajout : « Heilberufe (Physiotherapie, Hebamme): Heilbehandlungen sind ohnehin umsatzsteuerfrei. »
5. **06-suite1/2 : formulaire long avant le résultat.** Bannière « Bleibt Ihnen: 2.355 € ↓ ».
6. **06-suite3, « 1.645 € (41 %) ».** Texte : « 41 % – davon 30 % Versicherungen, 11 % Steuer ».
7. **06-replis, « Nach Gewinn: 744 € ».** Texte : « (lohnt sich nur bei niedrigem Gewinn) ».
8. **06-suite4, paragraphe § 32a EStG** sous le résultat : le replier ou commencer simplement.

## 7. À garder

Le titre ; le bouton métier ; « Rentenversicherung ist für Sie Pflicht und schon eingerechnet… » ; « Gewerbesteuer 0 € (Freier Beruf) » ; l'encadré « Zurücklegen » ; la ligne TVA des Heilbehandlungen ; le rappel des trois mois ; les dates des Vorauszahlungen ; « Wert lassen ».

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10
