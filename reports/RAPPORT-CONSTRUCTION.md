# RAPPORT-CONSTRUCTION : steuernselbststaendige.de

## État au 2026-11-26 (portage de la trame, commit 964ade6)
- Trame 2026-11-25 portée (REPORT-SITES.md) : fichiers copiés ; fusions faites en gardant les ajouts du site (NumberField `help` ReactNode et `placeholder`, Toggle ✓, MiniSim `cta` et `data-verdict`, couleurs navy-700, en-tête noir et jaune, `LANG_TAGS` en → en-GB dans `localeDe`).
- Menu par situation : Rechner, Gewerbesteuer, Vorauszahlung (ancres de l'accueil) + 4 rubriques (Ich fange an, Umsatzsteuer, Steuererklärung und Kosten, Versicherung).
- Texte de fond de l'accueil et des pages replié sous l'outil (`<details data-fond>`), ouvert par une ancre.
- Abgabenrechner :
  - Tätigkeit avec Handwerk, Hebamme/Physio, Lehrer/Coach ; la Rentenversicherung est cochée d'office pour eux (§ 2 Satz 1 Nr. 1, 2, 3, 8 SGB VI), Hebamme/Physio/Lehre sans Gewerbesteuer (§ 18 EStG) ;
  - « Hauptkunde » corrigé en « rund fünf Sechstel » (§ 2 Satz 1 Nr. 9 SGB VI) ;
  - Hebesatz : 10 grandes villes en un appui, et le lien vers la liste DIHK (Stand 01.07.2026, vérifiée sur la page DIHK le 2026-11-26) ;
  - résultat sur une seule période (im Monat / im Jahr) ; Vorauszahlungen, Mehrkosten, notes repliées dans « Details ».
- Contrôles sans navigateur : tous à 0, vitest 168 OK. Contrôles navigateur (`npm run check` complet) en attente du verrou Playwright, très encombré (dizaines d'agents en file).
- Tour 18 : dossier `reports/test-naif-2026-11-26-tour18` ; script `scratchpad/tout18.sh` (check puis captures sous un seul verrou).

## Recommandation
Le site est construit et propre : `npm run check` sort en 0. Le seuil du test naïf (toutes les notes ≥ 7) n'est **pas atteint** après 17 tours.

La Clarté et l'Utilité sont à 7-8 pour la plupart des profils. La Facilité reste à 6 chez 1 ou 2 testeurs par tour, chaque fois sur un métier particulier : artisan, kiné, sage-femme, débutant.

**En pause à la demande du coordinateur.** Une refonte de la trame est validée : menu court, pays vide par défaut, texte de fond et sources repliés sous le résultat. Elle sera portée dans ce site, puis on refera un tour de test. Aucun tour 18 n'a été lancé. Le commit 80b0d97, qui corrige les points du tour 17, n'a pas été testé.

### Ce que les testeurs reprochent encore (tours 15 à 17)
- Le chiffre phare est calculé sans retraite. Les métiers soumis d'office (artisan, kiné, sage-femme, coach) doivent cliquer eux-mêmes.
- Le Hebesatz est à chercher hors du site.
- Le résultat est long et mélange mois, trimestre et année. Le texte juridique sous le calculateur est trop dense, ce que la refonte de la trame doit régler.
- La famille et l'église sont repliées. Le Splitting n'est pas clair quand le conjoint travaille.
- Le menu n'a pas d'entrée « Rechner », « Gewerbesteuer » ni « Vorauszahlung ».
- Le Fahrtenbuch ne donne pas l'économie d'impôt en euros, et la distance vers l'atelier est cachée.
- Le § 13b pour les prestations de construction n'est pas traité.
- Les exemples par défaut des pages KU et UStVA ne correspondent pas à quelqu'un qui vient de se lancer.

## Domaines
1. steuernselbststaendige.de (préféré)
2. kleinunternehmerrechner.de
3. freelancersteuern.de

Aucun achat. Le détail est dans DOMAINES.md.

## Chiffres
- 42 pages indexables (38 pages de contenu DE+EN, 58 fichiers construits).
- `npm run check` (80b0d97) sort en 0 :
  - check-code 0 défaut ;
  - 149 tests vitest OK ;
  - check-layout 42 pages × 4 largeurs, 0 défaut ;
  - check-saisie 20 calculateurs, 0 défaut ;
  - check-regles 0 KO ;
  - check-motcle 0/38 ;
  - portefeuille : aucun lien, aucun doublon (rien sur la Gründung, laissée au site n° 14).

## Dernier tour (17, version 2cae7be)
- Katrin (Hebamme) : Clarté 7, Facilité 6, Utilité 6.
- Jonas (électricien qui débute) : Clarté 7, Facilité 6, Utilité 7.
- Ahmet (consultant) : Clarté 8, Facilité 7, Utilité 8.
- Moyennes : 7,3 / 6,3 / 7,0.

Les corrections qui en découlent sont dans 80b0d97 et n'ont pas été testées (voir synthese.md du tour 17).

## Volume
Non mesuré page par page. Selon les fourchettes KP de l'étude, environ 230 846 recherches par mois sur 19 requêtes (DE).

## Ce qui reste
- Tour 18 du test naïf, puis `check-test-naif.py <site> --moyenne-min=7`.
- SERP géolocalisée et KP exact par page.
- Achat du domaine et déploiement, par l'éditeur.
- Confirmer les Rechengrößen 2027 et le JStG 2026.
- Revue juridique :
  - éligibilité KSK ;
  - 7 % sur les droits d'utilisation ;
  - seuil du Regelbeitrag RV ;
  - Rentenpflicht des professions de santé (§ 2 SGB VI) ;
  - exonération § 4 Nr. 14 ;
  - demi-cotisation des artisans qui débutent ;
  - § 13b pour les prestations de construction (non traité).
- Icône à copier dans `_trame/icones-propres/` par l'éditeur.

## Défauts de la trame
- Verrou mkdir ou verrou fichier pour Playwright.
- MiniSim : valeurAffichee ignorait lang.
- LANG_TAGS en-DE affiche « 35 % ».
- La regex des tests force `30_000`.
- Clamp ne rend que du texte, donc le HTML est échappé.
- MentionExemple écrit « Zahl » pour Ja/Nein.
- Boîte « Weitere Angaben » avec une seule ligne, et pas perçue comme cliquable.
- URL des sources BMF instables.
- Ponctuation « ?: » dans les hypothèses de MiniSim (corrigée côté site).
- Le check de layout ne détecte un Toggle à 3 options trop large qu'après le build.
- Les testeurs naïfs ne voient que les valeurs d'exemple : chaque métier non prévu par défaut retombe à Facilité 6.

## Historique des tours

- Tour 1 (2ffe93b) : Sabine 6/6/7, Jonas 6/6/7, Günter 5/4/7 → seuil non atteint. Synthèse : test-naif-2026-11-25/synthese.md.
- Corrections du tour 1 appliquées, `npm run check` exit 0, commit local 5e27ce3.
- Tour 2 : captures dans test-naif-2026-11-25-tour2/captures (version.txt = 5e27ce3), puis 3 testeurs neufs.
- Commande suivante : `python3 ~/Documents/GitHub/_trame/check-test-naif.py <site> --moyenne-min=7`.
- Tour 2 (5e27ce3) : Petra 6/6/7, Mehmet 6/6/7, Ursula 6/6/7 → seuil non atteint. Synthèse : test-naif-2026-11-25-tour2/synthese.md.
- Corrections du tour 2 appliquées ; tour 3 en cours (dossier test-naif-2026-11-25-tour3).
- Tour 3 (ce383a5) : Lena 7/6/6, Thomas 7/7/6, Hannelore 5/4/3 → seuil non atteint. Corrections appliquées ; tour 4 en cours (test-naif-2026-11-25-tour4).
- Tour 4 (d955600) : Katrin 7/7/7, Stefan 7/6/6, Aylin 7/6/7 → seuil non atteint de peu. Corrections appliquées ; tour 5 en cours.
- Tour 5 (a136d22) : Julia 8/7/8, Markus 7/6/6, Sophie 8/7/8 → seuil non atteint (artisan). Corrections appliquées ; tour 6 en cours.
- Tour 6 (92a713c) : Daniel 7/6/6, Miriam 7/6/7, Felix 7/6/8 → seuil non atteint (Facilité 6, défaut RV « Keine Pflicht »). Corrections appliquées (défaut Gewerbe, alerte RV 0 €, ligne Gewerbesteuer séparée…) ; tour 7 : check, commit, captures test-naif-2026-11-25-tour7, 3 testeurs neufs.
- Tour 7 (0b5ab94) : check exit 0, 51 captures dans test-naif-2026-11-25-tour7 ; testeurs Bernd (menuisier), Nadine (traductrice), Tobias (consultant SAP) en cours.
- Tour 7 (0b5ab94) : Bernd 7/6/7, Nadine 7/7/6, Tobias 7/6/7 → seuil non atteint. Corrections appliquées (alerte RV sous le champ, Gewerbesteuer/Anrechnung, 7.024 vs 3.456, TVA chiffrée, KSK qui). Prochaine étape : check, commit, captures tour8, 3 testeurs.
- Tour 8 (7f4c18f) : check exit 0, 51 captures (0 erreur JS) ; testeurs Ralf (installateur), Clara (photographe), Ahmet (coursier) en cours.
- Tour 8 (7f4c18f) : Ralf 7/6/7, Clara 7/6/7, Ahmet 7/7/7 → seuil non atteint. Corrections (RV Ja/Nein visible, bandeau à mettre de côté, Gewerbesteuer unterm Strich). Tour 9 : check, commit, captures tour9.
- Tour 9 (2c91438) : check exit 0, 51 captures (0 erreur JS) ; testeurs Uwe (couvreur), Hanna (illustratrice) lancés ; 3e testeur (Jan, marketing) à lancer dès qu'un créneau d'agent se libère (limite de 20 agents simultanés).
- Tour 9 (2c91438) : Uwe 8/7/6, Hanna 7/7/8, Jan 8/7/8 → seuil non atteint (artisan). Corrections appliquées ; tour 10 : check, commit, captures tour10, 3 testeurs.
- Tour 10 (d093edb) : check exit 0, captures OK (0 erreur JS) ; testeurs Frank (peintre), Lisa (rédactrice), Murat (développeur) en cours.
- Tour 10 (d093edb) : Frank 7/6/8, Lisa 8/6/8, Murat 7/7/8 → seuil non atteint (Facilité). Corrections appliquées ; tour 11 en préparation.
- Tour 11 (57c5957) : check exit 0, captures OK ; testeurs Dirk (électricien), Eva (graphiste), Sven (consultant) en cours.
- Tour 11 (57c5957) : Dirk 7/7/8, Eva 7/6/8, Sven 8/7/8 → seuil non atteint de peu. Corrections appliquées ; tour 12.
- Tour 12 (4e7f708) : check exit 0, captures OK ; testeurs Holger (plombier), Mia (designer), Kai (développeur) en cours.
- Tour 12 (4e7f708) : Holger 7/6/7, Mia 7/6/8, Kai 7/7/8 → seuil non atteint. Corrections appliquées ; tour 13.
- Tour 13 (9a77135) : check exit 0, captures OK ; testeurs Jürgen (carreleur), Sarah (journaliste), Paul (ingénieur) en cours.
- Tour 13 (9a77135) : Jürgen 7/6/8, Sarah 7/6/8, Paul 7/6/8 → Facilité 6. Simplification appliquée ; tour 14.

Tour 14 (4d8792e) : 7/6/8 ×3 (artisan, traductrice, consultant IT). Bloquants communs :
- « oben KSK » ;
- ligne « unterm Strich » inexistante ;
- montant d'Einkommensteuer « weniger » incohérent ;
- retraite d'un artisan exclue des montants mis en avant.
Corrigé dans d5dfcd4 ; tour 15 en cours.

Tour 15 (d5dfcd4) :
- Lena 8/7/8 ;
- Sabine 8/7/8 ;
- Mehmet (Installateurmeister) 7/6/7.

Il reste l'artisan : retraite sur Nein par défaut, et un écart à expliquer. Correctifs du tour 16 :
- choix « Handwerk », qui active la Rentenpflicht ;
- total avec retraite affiché dans le bandeau.

Tour 16 (c4fd60a) :
- Uwe : 7/7/8 ;
- Tobias : 7/7/8 ;
- Petra (kiné) : 7/6/5.

Corrections : professions de santé (RV et TVA), bandeau découpé, Mehrkosten 0 masqué. Tour 17.
