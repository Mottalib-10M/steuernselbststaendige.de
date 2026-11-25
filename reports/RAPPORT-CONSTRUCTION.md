# RAPPORT-CONSTRUCTION — steuernselbststaendige.de (état intermédiaire)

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
