# Jeu 28 · Cybermenaces et risques

Jeu en direct couplé aux PowerPoint du jeu 28 (MEWO, FM01, RNCP39611 BC03), un seul jeu sur deux jours
(codes de séance `CYB28J1` et `CYB28J2`), construit sur le moteur commun `moteur-jeuxlive` (règles 30, 41).

## Pages
- `joueur.html` — écran joueur (inscription, Questions de cours, signalement, rappel).
- `tdc.html` — tour de contrôle enseignant (voyant, plan B, correction, classement, export, nouvelle partie).
- `projection.html` — classement projeté (pseudos et avatars uniquement).

## Données publiées (`publication/`)
- `cours-questions.json` : les 52 Questions de cours (énoncés et propositions, sans corrigé), numérotées en continu
  (jour 1 : 1–24, jour 2 : 25–52).
- `cours_enc.json` : corrigés chiffrés (AES-GCM, clé dérivée du code de la tour par PBKDF2-SHA256, 200000 itérations) —
  jamais lisibles sans le code de la tour, qui ne figure que dans le document enseignant confidentiel (hors dépôt).

## Ce qui manque encore (voir le document enseignant confidentiel)
- Relais Cloudflare à vérifier en conditions réelles (le moteur est en place, routes `/ws` et `/ps`).
- QR code « secours téléphone » (adresse à encoder, voir le dossier `document/joueurs` sur OneDrive).
- Banque de 600 questions du test final (règle 33) : non construite. Le moteur (`AC.TEST`, `AC.BILAN`) est prêt à l'accueillir
  dès que la banque existera ; voir `tools/` dans le jeu 26 pour le gabarit de fabrication.
- Export de séance : version « questions de cours » livrée (synthèse + classement + détail, note au fil de l'eau /20) ;
  à étendre avec le paquet `JeuxLiveExport.paquetTestFinal` quand le test final existera.

© 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.
