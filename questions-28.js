/* © 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.
   Questions des deux supports (Jour 1 v11, Jour 2 v8), rappels de cours et étiquettes de page. Aucune clé de réponse (règles 33 et 42). */
AC.QUESTIONS = {
 "CYB28J1": {
  "titre": "Jour 1 · Menaces et impacts",
  "pages": {
   "6": "QJ1-1",
   "7": "QJ1-1:c",
   "16": "fiche",
   "19": "QJ1-2",
   "20": "QJ1-2:c",
   "24": "QJ1-3",
   "25": "QJ1-3:c",
   "27": "QJ1-4",
   "28": "QJ1-4:c",
   "30": "QJ1-5",
   "31": "QJ1-5:c",
   "39": "QJ1-6",
   "40": "QJ1-6:c",
   "44": "QJ1-7",
   "45": "QJ1-7:c",
   "49": "QJ1-8",
   "50": "QJ1-8:c",
   "52": "QJ1-9",
   "53": "QJ1-9:c",
   "55": "QJ1-10",
   "56": "QJ1-10:c",
   "64": "QJ1-11",
   "65": "QJ1-11:c",
   "69": "QJ1-12",
   "70": "QJ1-12:c",
   "73": "QJ1-13",
   "74": "QJ1-13:c",
   "78": "QJ1-14",
   "79": "QJ1-14:c",
   "87": "QJ1-15",
   "88": "QJ1-15:c",
   "95": "QJ1-16",
   "96": "QJ1-16:c",
   "97": "ex1",
   "98": "ex1",
   "100": "Ex1:c",
   "103": "QJ1-17",
   "104": "QJ1-17:c",
   "107": "QJ1-18",
   "108": "QJ1-18:c",
   "110": "QJ1-19",
   "111": "QJ1-19:c",
   "115": "QJ1-20",
   "116": "QJ1-20:c",
   "118": "QJ1-21",
   "119": "QJ1-21:c",
   "122": "QJ1-22",
   "123": "QJ1-22:c",
   "128": "QJ1-23",
   "129": "QJ1-23:c",
   "130": "ex2",
   "131": "ex2",
   "133": "Ex2:c",
   "136": "QJ1-24",
   "137": "QJ1-24:c",
   "138": "journal"
  },
  "qs": [
   {
    "num": "J1-1",
    "p": 6,
    "q": "Lequel de ces événements est une cybermenace ?",
    "o": [
     "Une coupure électrique de 10 minutes dans un hôpital, pendant une maintenance prévue",
     "Un courriel qui imite la direction financière pour obtenir un virement urgent",
     "Un agent qui oublie son badge à la maison le jour d'un audit interne",
     "Une mise à jour planifiée du dossier patient un dimanche, avec l'accord du service informatique"
    ],
    "rap": "Une menace suppose une intention : cherchez d'abord s'il y a un acteur qui veut nuire, puis ce qu'il vise."
   },
   {
    "num": "J1-2",
    "p": 19,
    "q": "Selon l'observatoire 2025 du CERT Santé, quel est le vecteur de compromission le plus fréquent dans le secteur santé ?",
    "o": [
     "Le VPN, avec environ un tiers des compromissions",
     "L'annuaire Active Directory, avec environ un quart des compromissions",
     "La messagerie, avec environ la moitié des compromissions",
     "Les comptes de maintenance, avec environ les deux tiers des compromissions"
    ],
    "rap": "Un vecteur de compromission est la porte par laquelle l'attaquant entre. Repensez aux ordres de grandeur de la page précédente et à l'outil que tout le monde utilise chaque jour."
   },
   {
    "num": "J1-3",
    "p": 24,
    "q": "Un agent de Novaria reçoit un SMS : « Votre colis de matériel médical est bloqué, payez 1,99 € ici » avec un lien. Comment s'appelle cette variante ?",
    "o": [
     "Le smishing : hameçonnage par SMS",
     "Le vishing : hameçonnage par appel téléphonique",
     "Le quishing : hameçonnage par QR code piégé",
     "Le spear phishing : message personnalisé pour une victime précise"
    ],
    "rap": "Les variantes du phishing portent le nom de leur canal ou de leur degré de ciblage : SMS, voix, QR code, message personnalisé."
   },
   {
    "num": "J1-4",
    "p": 27,
    "q": "Dans ce scénario, Camille a bien saisi son mot de passe puis validé son code MFA sur le faux portail. Trois minutes plus tard, l'attaquant consulte sa messagerie sans qu'aucune alerte ne se déclenche côté service. Pourquoi le MFA n'a-t-il pas arrêté l'attaque ?",
    "o": [
     "Le service a autorisé la connexion car l'adresse IP de Camille était reconnue comme habituelle",
     "Le code MFA de Camille reste valable plusieurs jours, ce qui a permis à l'attaquant de le ressaisir plus tard",
     "Le faux portail a deviné le code MFA par force brute pendant que Camille le tapait",
     "Le faux portail a copié le cookie de session renvoyé après la validation du MFA, et ce cookie suffit à lui seul au vrai service"
    ],
    "rap": "Après une authentification réussie, le service remet au navigateur une preuve de session. Demandez-vous ce que voit un portail placé au milieu de l'échange."
   },
   {
    "num": "J1-5",
    "p": 30,
    "q": "Atelier : repérez les indices d'un message piégé. Quels éléments doivent vous alerter ? (3 bonnes réponses)",
    "o": [
     "Le nom de domaine imite celui de l'hôpital (novaria-hosp1tal.fr)",
     "Le message arrive un lundi matin",
     "Le message menace de suspendre la messagerie sous 2 heures",
     "Le message vouvoie le destinataire",
     "Il demande de saisir son mot de passe via un lien"
    ],
    "rap": "Relisez l'expéditeur lettre par lettre, puis cherchez la pression exercée et ce que l'on vous demande de donner.",
    "multi": true,
    "k": 3,
    "code": "De : service-informatique@novaria-hosp1tal.fr · Objet : URGENT, votre messagerie sera suspendue dans 2 h · « Cliquez ici pour confirmer votre mot de passe »"
   },
   {
    "num": "J1-6",
    "p": 39,
    "q": "Un courriel du « directeur financier » demande à Camille de changer le RIB d'un fournisseur avant vendredi 18 h, avec un numéro de téléphone en signature. Quel est le meilleur premier réflexe ?",
    "o": [
     "Rappeler le fournisseur au numéro déjà présent dans son dossier, pas celui du courriel",
     "Appeler le numéro de la signature pour faire confirmer le changement par le directeur",
     "Modifier le RIB aujourd'hui, puisque le message vient de la direction et que la signature est habituelle",
     "Répondre au courriel pour demander le motif et le nouveau RIB avant d'agir"
    ],
    "rap": "Une demande inhabituelle se vérifie par un canal indépendant : un canal que l'expéditeur du message n'a pas pu choisir."
   },
   {
    "num": "J1-7",
    "p": 44,
    "q": "En 2026, de faux manifestes de mise à jour ont été diffusés pour un éditeur de logiciel très utilisé. Qu'est-ce qui rend l'attaque efficace, sans qu'aucune faille du système ne soit exploitée ?",
    "o": [
     "Le ver se propage seul par SMB (partage de fichiers Windows), sans aucune action de l'utilisateur, sur tout le réseau local",
     "Le téléchargement semble venir de l'éditeur, donc de la source qu'on croit fiable",
     "Le rançongiciel chiffre les fichiers dès le premier lancement du programme, avant même tout contact réseau",
     "La macro d'un document Office s'exécute à l'ouverture et télécharge le code, depuis un courriel reçu"
    ],
    "rap": "Une attaque de la chaîne d'approvisionnement passe par un tiers. Demandez-vous à qui l'utilisateur accorde sa confiance."
   },
   {
    "num": "J1-8",
    "p": 49,
    "q": "Quelles entrées initiales un rançongiciel emprunte-t-il fréquemment ? (3 bonnes réponses)",
    "o": [
     "Un courriel piégé (phishing)",
     "Un écran de veille trop long",
     "Un accès à distance exposé sans MFA (RDP, VPN)",
     "Une faille non corrigée sur un équipement exposé à Internet",
     "Un fond d'écran modifié par l'utilisateur"
    ],
    "rap": "L'accès initial est le premier pas dans le réseau. Écartez ce qui n'ouvre aucune porte à distance.",
    "multi": true,
    "k": 3
   },
   {
    "num": "J1-9",
    "p": 52,
    "q": "Un poste de Novaria a été « nettoyé » : le fichier malveillant visible a été supprimé. Après redémarrage, l'infection revient. Quelle est l'explication la plus probable ?",
    "o": [
     "L'antivirus a été mis à jour trop tard, après la phase d'infection initiale du poste",
     "Une tâche planifiée créée par l'attaquant a réinstallé le logiciel",
     "Le disque dur est en fin de vie et corrompt le fichier supprimé à chaque redémarrage du poste",
     "Le mot de passe de l'utilisateur est trop court pour résister à une attaque par dictionnaire"
    ],
    "rap": "Supprimer un fichier visible ne supprime pas forcément ce qui l'a installé. Pensez au mot « persistance »."
   },
   {
    "num": "J1-10",
    "p": 55,
    "q": "Les sauvegardes de Novaria sont stockées en SI-1, sur le même réseau que les serveurs, et n'ont jamais été restaurées. Un rançongiciel chiffre les serveurs. Que risque-t-on ?",
    "o": [
     "Rien : les sauvegardes sont toujours à l'abri d'un rançongiciel, même stockées sur le réseau de production",
     "On perd seulement les données de la veille, rien de plus, puisque la sauvegarde de nuit a bien été faite",
     "On peut restaurer immédiatement : un fichier de sauvegarde est toujours valide",
     "Les sauvegardes peuvent être chiffrées aussi, et on ignore si elles se restaurent"
    ],
    "rap": "Deux questions pour juger une sauvegarde : est-elle hors de portée de l'attaquant ? a-t-elle déjà été restaurée ?"
   },
   {
    "num": "J1-11",
    "p": 64,
    "q": "Selon la PSSIE, comment une entité doit-elle construire sa PSSI ?",
    "o": [
     "En achetant les produits que recommande son fournisseur, sans analyse préalable de ses risques",
     "En reprenant la circulaire de 2014 sans rien adapter",
     "En inventoriant ses systèmes, en analysant leurs risques, puis en établissant un plan d'action",
     "En auditant ses équipements une fois par an, sans inventaire"
    ],
    "rap": "La démarche suit un ordre logique : on ne protège bien que ce que l'on connaît."
   },
   {
    "num": "J1-12",
    "p": 69,
    "q": "Quelle affirmation sur l'IDS et l'IPS est exacte ?",
    "o": [
     "L'IPS peut bloquer le trafic malveillant, l'IDS se limite à alerter",
     "L'IDS bloque le trafic, l'IPS se limite à alerter",
     "L'IDS et l'IPS bloquent toujours le même trafic",
     "L'IPS est un pare-feu qui ne filtre aucun flux"
    ],
    "rap": "Regardez la dernière lettre de chaque sigle : D pour détection, P pour prévention."
   },
   {
    "num": "J1-13",
    "p": 73,
    "q": "Le SOC (centre de supervision de la sécurité) voit 5 000 échecs de connexion en 40 minutes sur le portail des agents : une seule tentative par compte, toujours « Printemps2026! ». Quelle technique est en cours ?",
    "o": [
     "Le credential stuffing : des couples identifiant et mot de passe volés ailleurs, rejoués un par un",
     "Le password spraying : un mot de passe courant testé sur de nombreux comptes",
     "La force brute distribuée : plusieurs essais par compte, depuis un botnet",
     "Le phishing de masse : un lien envoyé à 5 000 agents pour voler leurs mots de passe"
    ],
    "rap": "Comptez le nombre d'essais par compte et regardez si le mot de passe change."
   },
   {
    "num": "J1-14",
    "p": 78,
    "q": "Quel mot de passe offre la plus grande entropie, s'il est tiré au hasard ?",
    "o": [
     "6 caractères parmi 94 symboles imprimables (environ 39,3 bits)",
     "9 lettres minuscules tirées au hasard, sans chiffre ni symbole (environ 42,3 bits)",
     "8 caractères tirés au hasard parmi les 62 lettres et chiffres (environ 47,6 bits)",
     "5 mots tirés au hasard dans 7 776 mots (environ 64,6 bits)"
    ],
    "rap": "Entropie = nombre d'éléments tirés × log2(taille de l'alphabet). Comparez les résultats, pas l'apparence."
   },
   {
    "num": "J1-15",
    "p": 87,
    "q": "Quelles mesures réduisent l'effet d'une attaque DDoS sur la porte d'entrée de TéléSuivi ? (3 bonnes réponses)",
    "o": [
     "Un service de filtrage anti-DDoS en amont de l'hébergement",
     "Une limitation du nombre de requêtes par source (rate limiting)",
     "Augmenter la longueur des mots de passe des agents",
     "Un mode de repli : une procédure d'alerte téléphonique si la remontée est coupée",
     "Désactiver le journal d'événements pour économiser de la place"
    ],
    "rap": "Une attaque DDoS vise la disponibilité. Cherchez ce qui absorbe, ce qui limite et ce qui remplace.",
    "multi": true,
    "k": 3
   },
   {
    "num": "J1-16",
    "p": 95,
    "q": "Les journaux du pare-feu montrent 40 Go envoyés la nuit vers une adresse hors réseau, depuis le serveur de dossiers, avant le chiffrement du lendemain. Quelle étape de la chaîne d'attaque se déroule ?",
    "o": [
     "La reconnaissance",
     "Le déplacement latéral",
     "L'exfiltration",
     "L'installation d'une porte dérobée"
    ],
    "rap": "Regardez le sens du mouvement : vers l'intérieur, à l'intérieur, ou vers l'extérieur ?"
   },
   {
    "num": "J1-17",
    "p": 103,
    "q": "Une attaque touche le dossier patient de Novaria. Quels événements correspondent à une perte d'intégrité ? (2 bonnes réponses)",
    "o": [
     "Un attaquant modifie la posologie d'une prescription dans le dossier",
     "Un rançongiciel rend le dossier patient inaccessible pendant 2 jours",
     "Une restauration réintègre des enregistrements corrompus sans que personne ne le voie",
     "Un fichier de patients est publié sur Internet"
    ],
    "rap": "Confidentialité : qui peut lire ? Intégrité : la donnée est-elle exacte ? Disponibilité : est-elle accessible ?",
    "multi": true,
    "k": 2
   },
   {
    "num": "J1-18",
    "p": 107,
    "q": "Pourquoi une fuite de données de santé est-elle plus grave qu'une fuite de mots de passe ?",
    "o": [
     "Les mots de passe ne sont jamais réutilisés d'un site à l'autre",
     "Les données de santé sont toujours chiffrées par les hébergeurs",
     "Le RGPD ne protège que les données de santé, pas les autres données",
     "Une donnée de santé ne se renouvelle pas et sa divulgation dure"
    ],
    "rap": "Demandez-vous ce que la victime peut faire après la fuite : que peut-elle changer, et que ne peut-elle pas changer ?"
   },
   {
    "num": "J1-19",
    "p": 110,
    "q": "Le RPO de PharmaStock est de 2 heures. La sauvegarde est faite chaque nuit à 1 h. Une panne survient à 10 h. Que peut-on dire ?",
    "o": [
     "L'objectif est tenu : seulement 2 heures de données sont perdues depuis la panne",
     "L'objectif n'est pas tenu : jusqu'à 9 heures de données sont perdues",
     "L'objectif est tenu : aucune donnée n'est perdue grâce à la sauvegarde nocturne",
     "On ne peut pas conclure sans connaître le RTO de l'application"
    ],
    "rap": "Le RPO porte sur les données perdues. Mesurez le temps écoulé entre la dernière copie et la panne."
   },
   {
    "num": "J1-20",
    "p": 115,
    "q": "Le RTO d'une application de Novaria est de 4 heures. Elle est indisponible de 8 h à 15 h. Quel est le dépassement ?",
    "o": [
     "3 heures",
     "7 heures",
     "4 heures",
     "Aucun dépassement : 7 heures de panne sont normales"
    ],
    "rap": "Calculez d'abord la durée réelle de la panne, puis comparez-la à la durée maximale acceptée."
   },
   {
    "num": "J1-21",
    "p": 118,
    "q": "Avec 120 000 € par jour de mode dégradé, une protection coûte 300 000 € et réduit une interruption de 12 jours à 5 jours. Quel gain sur cette interruption ?",
    "o": [
     "360 000 € évités, soit à peine plus que le coût de la protection elle-même",
     "Aucun gain : un jour de mode dégradé coûte toujours la même chose, quelle que soit la protection",
     "840 000 € évités, contre 300 000 € de coût : l'investissement est rentable",
     "1 440 000 € évités : la protection supprime totalement l'interruption de 12 jours"
    ],
    "rap": "Le gain vient des jours évités, multipliés par le coût d'une journée. Comparez ensuite au prix de la mesure."
   },
   {
    "num": "J1-22",
    "p": 122,
    "q": "Quels éléments font partie d'une préparation à l'interruption ? (3 bonnes réponses)",
    "o": [
     "Une procédure papier pour les admissions et prescriptions",
     "Un test de restauration de MédiNova chaque trimestre",
     "Une mise à jour cosmétique de l'interface du dossier patient",
     "Une liste de contacts d'urgence : DSI, RSSI, prestataire, autorités",
     "Supprimer les anciennes sauvegardes pour gagner de la place"
    ],
    "rap": "Se préparer, c'est savoir travailler sans l'outil, savoir le remettre en marche et savoir qui appeler.",
    "multi": true,
    "k": 3
   },
   {
    "num": "J1-23",
    "p": 128,
    "q": "Novaria, hôpital supposé soumis à NIS 2, prend connaissance d'une fuite de dossiers patients le lundi à 9 h. Que doit-elle à la CNIL, au titre du seul RGPD ?",
    "o": [
     "Une notification dans les meilleurs délais et, si possible, 72 heures au plus tard, soit jeudi à 9 h",
     "Une alerte précoce sous 24 heures, puis un rapport intermédiaire sous 72 heures",
     "Rien à la CNIL : NIS 2 impose la notification, pas le RGPD",
     "Un rapport final sous un mois, sans étape avant cette échéance"
    ],
    "rap": "Séparez les deux textes : le RGPD concerne les données personnelles, NIS 2 la sécurité des réseaux. Les destinataires et les délais diffèrent."
   },
   {
    "num": "J1-24",
    "p": 136,
    "q": "Parmi ces situations, laquelle est un impact subi par Novaria, et non une action de l'attaquant ?",
    "o": [
     "Un courriel piégé envoyé à la cardiologie, pas encore ouvert",
     "Le vol d'identifiants d'un agent sur un site tiers",
     "Des consultations reportées de 48 heures, faute d'accès au dossier des patients",
     "Une saturation volontaire de l'entrée de TéléSuivi"
    ],
    "rap": "Demandez-vous qui est le sujet de la phrase : l'attaquant qui agit, ou l'hôpital qui subit ?"
   }
  ]
 },
 "CYB28J2": {
  "titre": "Jour 2 · Protéger et réagir",
  "pages": {
   "4": "QJ2-1",
   "5": "QJ2-1:c",
   "6": "QJ2-2",
   "7": "QJ2-2:c",
   "8": "QJ2-3",
   "9": "QJ2-3:c",
   "10": "QJ2-4",
   "11": "QJ2-4:c",
   "12": "QJ2-5",
   "13": "QJ2-5:c",
   "19": "QJ2-6",
   "20": "QJ2-6:c",
   "22": "Ex-atelier-S8",
   "23": "Ex-atelier-S8:c",
   "28": "QJ2-7",
   "29": "QJ2-7:c",
   "30": "QJ2-8",
   "31": "QJ2-8:c",
   "33": "QJ2-9",
   "34": "QJ2-9:c",
   "36": "QJ2-10",
   "37": "QJ2-10:c",
   "43": "QJ2-11",
   "44": "QJ2-11:c",
   "45": "QJ2-12",
   "46": "QJ2-12:c",
   "49": "QJ2-13",
   "50": "QJ2-13:c",
   "53": "QJ2-14",
   "54": "QJ2-14:c",
   "60": "QJ2-15",
   "61": "QJ2-15:c",
   "62": "QJ2-16",
   "63": "QJ2-16:c",
   "64": "Ex-S10",
   "65": "Ex-S10:c",
   "72": "QJ2-17",
   "73": "QJ2-17:c",
   "74": "QJ2-18",
   "75": "QJ2-18:c",
   "80": "Ex-S12",
   "81": "Ex-S12:c",
   "82": "QJ2-19",
   "83": "QJ2-19:c",
   "84": "QJ2-20",
   "85": "QJ2-20:c",
   "91": "QJ2-21",
   "92": "QJ2-21:c",
   "100": "QJ2-22",
   "101": "QJ2-22:c",
   "103": "QJ2-23",
   "104": "QJ2-23:c",
   "106": "QJ2-24",
   "107": "QJ2-24:c",
   "112": "QJ2-25",
   "113": "QJ2-25:c",
   "118": "QJ2-26",
   "119": "QJ2-26:c",
   "126": "QJ2-27",
   "127": "QJ2-27:c",
   "135": "QJ2-28",
   "136": "QJ2-28:c",
   "138": "ex3",
   "139": "ex3:c",
   "141": "ex4",
   "142": "ex4:c",
   "143": "ex3",
   "145": "ex4",
   "149": "ex5",
   "150": "Ex5:c",
   "151": "ex5",
   "155": "QJ2-29",
   "156": "QJ2-29:c",
   "157": "journal",
   "160": "TEST",
   "161": "TEST:c"
  },
  "qs": [
   {
    "num": "J2-1",
    "p": 4,
    "q": "Un agent de Novaria reçoit un courriel douteux. Au jour 1, nous avons vu que la moitié des compromissions en santé passent par la messagerie. Quel geste aide le plus l'hôpital ?",
    "o": [
     "Le supprimer aussitôt, pour que personne ne puisse l'ouvrir par erreur",
     "Le transférer à ses collègues, pour leur demander ce qu'ils en pensent",
     "Le signaler sans cliquer, afin de protéger aussi les autres agents",
     "Répondre à l'expéditeur, pour vérifier qu'il s'agit d'une vraie personne"
    ],
    "rap": "Pensez au collectif : quel geste permet à l'hôpital d'agir pour tous ceux qui ont reçu le même message ?"
   },
   {
    "num": "J2-2",
    "p": 6,
    "q": "Un rançongiciel chiffre les serveurs de Novaria, y compris les sauvegardes stockées sur le même réseau. Pourquoi les sauvegardes sont-elles touchées aussi ?",
    "o": [
     "Parce que toutes les sauvegardes sont automatiquement chiffrées par leur propre logiciel",
     "Parce qu'elles sont accessibles depuis le réseau attaqué, donc visibles et chiffrables comme le reste",
     "Parce que le rançongiciel cible uniquement les fichiers de sauvegarde en priorité, avant tout le reste du système",
     "Parce que les sauvegardes sont plus anciennes et donc plus vulnérables"
    ],
    "rap": "Un rançongiciel agit avec les droits et les accès du compte compromis. Demandez-vous ce que ce compte peut atteindre."
   },
   {
    "num": "J2-3",
    "p": 8,
    "q": "Reprise du jour 1 : parmi ces affirmations sur la chaîne d'attaque, lesquelles sont exactes ? (2 bonnes réponses)",
    "o": [
     "Le déplacement latéral désigne la toute première étape, avant l'accès initial",
     "L'exfiltration de données précède généralement le chiffrement, dans la double extorsion",
     "La reconnaissance se fait toujours après l'installation d'une porte dérobée",
     "Un compte qui se connecte à une heure ou à une machine inhabituelle est un signal à investiguer"
    ],
    "rap": "Remettez la chaîne dans l'ordre : se renseigner, entrer, s'installer, se déplacer, voler, chiffrer.",
    "multi": true,
    "k": 2
   },
   {
    "num": "J2-4",
    "p": 10,
    "q": "Le jour 1 a présenté le RPO et le RTO. Lequel de ces énoncés est exact ?",
    "o": [
     "Le RPO et le RTO mesurent tous deux la même chose, exprimée différemment",
     "Le RPO mesure la durée d'indisponibilité, le RTO mesure la donnée perdue",
     "Le RPO et le RTO ne concernent que les applications non critiques, jamais les systèmes réellement sensibles de l'hôpital",
     "Le RPO mesure la donnée qu'on accepte de perdre, le RTO mesure la durée d'indisponibilité qu'on accepte"
    ],
    "rap": "P comme point : jusqu'où remonte-t-on dans le temps ? T comme temps : combien dure l'arrêt ?"
   },
   {
    "num": "J2-5",
    "p": 12,
    "q": "Pourquoi le livrable de ce cours — la fiche menaces × impacts de TéléSuivi — est-il repris par les cours suivants (FM02, FM03, FM04) plutôt que refait à chaque fois ?",
    "o": [
     "Parce que c'est le même système d'information qui est étudié sous des angles différents, pas un nouveau travail à chaque cours",
     "Parce que chaque cours doit remplir le même formulaire sans lien entre eux",
     "Parce que la fiche est un exercice noté qui ne sert à rien après ce cours",
     "Parce que les cours suivants n'ont pas le temps de produire leur propre analyse du système d'information de l'hôpital, faute d'heures prévues au programme"
    ],
    "rap": "Cherchez ce qui reste identique d'un cours à l'autre : l'outil, l'enseignant ou l'objet étudié ?"
   },
   {
    "num": "J2-6",
    "p": 19,
    "q": "Parmi ces couples menace-vulnérabilité pour TéléSuivi, lesquels justifient une cotation « élevée » ou « critique » ? (2 bonnes réponses)",
    "o": [
     "Rançongiciel + sauvegardes accessibles depuis le réseau de production",
     "Phishing ciblé + absence de clé FIDO2 sur les comptes à privilèges",
     "Coupure électrique de 10 minutes + onduleur fonctionnel sur le site",
     "Mise à jour planifiée un dimanche + accord préalable du service informatique"
    ],
    "rap": "Une cotation croise deux questions : la menace est-elle active, et la vulnérabilité existe-t-elle vraiment ?",
    "multi": true,
    "k": 2
   },
   {
    "num": "J2-7",
    "p": 28,
    "q": "Le SOC de Novaria reçoit une alerte d'un équipement de sécurité réseau, mais le trafic suspect continue d'atteindre le serveur visé : l'équipement n'a rien bloqué. De quel équipement s'agit-il le plus probablement ?",
    "o": [
     "Un IPS : il devrait bloquer automatiquement, donc ce n'est pas lui",
     "Un pare-feu : il bloque toujours tout trafic non autorisé par ses règles",
     "Un IDS : il détecte et alerte, mais ne bloque pas le trafic lui-même",
     "Un VPN : il chiffre les échanges mais ne surveille jamais le contenu"
    ],
    "rap": "Séparez trois verbes : filtrer, détecter, bloquer. Lequel manque dans cette situation ?"
   },
   {
    "num": "J2-8",
    "p": 30,
    "q": "Quels équipements ou principes relèvent de la défense en profondeur plutôt que de la seule défense de périmètre ? (2 bonnes réponses)",
    "o": [
     "Un pare-feu de bordure unique, sans autre protection derrière",
     "Un antivirus sur les postes, seul et sans mise à jour",
     "Le cloisonnement réseau par VLAN, vu au jour 1",
     "Le principe Zero Trust de vérification à chaque accès"
    ],
    "rap": "La défense en profondeur suppose que la première barrière peut céder. Cherchez ce qui protège encore ensuite.",
    "multi": true,
    "k": 2
   },
   {
    "num": "J2-9",
    "p": 33,
    "q": "Les journaux du pare-feu de Novaria montrent une règle autorisant tout le trafic sortant, sans restriction, depuis le réseau biomédical. Quel est le principal risque de cette configuration ?",
    "o": [
     "Le pare-feu ralentirait fortement les équipements biomédicaux",
     "Les équipements biomédicaux ne pourraient plus communiquer entre eux ni avec le portail de supervision central",
     "Le pare-feu consommerait trop de mémoire à cause de cette règle",
     "Une donnée exfiltrée depuis un équipement biomédical compromis ne serait bloquée par aucune règle"
    ],
    "rap": "On surveille souvent ce qui entre. Demandez-vous ce qui peut sortir, et vers où."
   },
   {
    "num": "J2-10",
    "p": 36,
    "q": "Novaria rédige sa PSSI. Laquelle de ces phrases est une règle que l'on peut contrôler ?",
    "o": [
     "Les agents font preuve de vigilance avec leurs identifiants, au bureau comme à domicile",
     "Le niveau de sécurité doit rester conforme à l'état de l'art du secteur hospitalier",
     "Les droits d'accès sont revus chaque année, et le RSSI signe le compte rendu",
     "Les services veillent à protéger au mieux les données sensibles des patients"
    ],
    "rap": "Une règle contrôlable répond à quatre questions : quelle action, à quelle fréquence, par qui, avec quelle preuve ?"
   },
   {
    "num": "J2-11",
    "p": 43,
    "q": "Dans le vecteur CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H, quelle métrique indique qu'aucun privilège n'est demandé ?",
    "o": [
     "AC:H, complexité élevée",
     "PR:N, aucun privilège requis",
     "UI:N, aucune interaction utilisateur",
     "S:U, portée inchangée"
    ],
    "rap": "Dans un vecteur CVSS, la lettre avant les deux points est le nom de la métrique. Traduisez-la de l'anglais."
   },
   {
    "num": "J2-12",
    "p": 45,
    "q": "Quel est le rôle de la NVD (NIST) dans le cycle d'une CVE ?",
    "o": [
     "Publier les correctifs de chaque éditeur",
     "Attribuer les identifiants CVE aux éditeurs",
     "Corriger les logiciels touchés par la faille",
     "Enrichir les fiches publiées avec scores, CWE et produits"
    ],
    "rap": "Trois acteurs se partagent le travail : celui qui gère le programme, ceux qui attribuent les identifiants, celui qui ajoute l'analyse."
   },
   {
    "num": "J2-13",
    "p": 49,
    "q": "Dans une architecture à deux pare-feux, où se situe la DMZ ?",
    "o": [
     "Entre le pare-feu externe et le pare-feu interne",
     "Derrière le pare-feu interne, avec les postes de travail",
     "Au-delà du pare-feu externe, directement sur Internet",
     "Dans le seul pare-feu interne, en zone isolée"
    ],
    "rap": "Une DMZ accueille ce qui doit être joignable de l'extérieur sans donner accès à l'intérieur."
   },
   {
    "num": "J2-14",
    "p": 53,
    "q": "Quelle fiche du kit de Cybermalveillance traite de l'hameçonnage ?",
    "o": [
     "La fiche bonnes pratiques « Les mots de passe »",
     "La fiche bonnes pratiques « Les sauvegardes »",
     "La fiche réflexe « L'hameçonnage »",
     "L'affiche A2 « Conseils »"
    ],
    "rap": "Le kit distingue les fiches selon leur but : prévenir par une habitude, ou réagir à un risque."
   },
   {
    "num": "J2-15",
    "p": 60,
    "q": "Le service informatique de Novaria veut chiffrer les flux entre les capteurs TéléSuivi et le portail de réception, sans ralentir le traitement de milliers de mesures par minute. Quelle approche choisir ?",
    "o": [
     "Un chiffrement entièrement asymétrique, plus sûr car il n'utilise qu'une seule paire de clés pour tous les flux, sans jamais avoir à gérer de clé symétrique",
     "Un chiffrement hybride : une négociation asymétrique initiale, puis une session symétrique pour le flux de données",
     "Aucun chiffrement, car le volume de données est trop important pour être chiffré en temps réel",
     "Un hachage de chaque mesure avant son envoi, ce qui équivaut à un chiffrement"
    ],
    "rap": "Le chiffrement symétrique est rapide, l'asymétrique résout l'échange de clé. Demandez-vous s'il faut vraiment choisir."
   },
   {
    "num": "J2-16",
    "p": 62,
    "q": "Parmi ces situations chez Novaria, lesquelles relèvent d'une mauvaise gestion des clés de chiffrement plutôt que d'un problème de chiffrement lui-même ? (2 bonnes réponses)",
    "o": [
     "La clé de chiffrement de la base MédiNova est stockée dans un fichier texte sur le même serveur que la base",
     "Le portail professionnel n'utilise aucun chiffrement en transit",
     "Les capteurs TéléSuivi envoient leurs mesures sans aucun chiffrement",
     "La même clé symétrique chiffre à la fois les sauvegardes et les flux en temps réel, sans rotation depuis 3 ans"
    ],
    "rap": "Distinguez deux défauts : le chiffrement est absent, ou bien il existe mais la clé est mal protégée.",
    "multi": true,
    "k": 2
   },
   {
    "num": "J2-17",
    "p": 72,
    "q": "Une faille est publiée avec un score CVSS de 9,9 sur 10. Elle ne figure pas dans le catalogue KEV et son score EPSS est de 0,01 (1 % de probabilité d'exploitation dans les 30 jours). Quelle est la meilleure décision ?",
    "o": [
     "La corriger dans le cycle normal de mise à jour, sans traitement d'urgence, car le risque réel d'exploitation reste très faible",
     "La traiter en urgence absolue avant toute autre tâche de l'équipe, uniquement parce que le score CVSS est très élevé et qu'il faut rassurer la direction rapidement",
     "L'ignorer complètement, car un score EPSS bas signifie qu'elle ne sera jamais exploitée",
     "Attendre qu'elle apparaisse dans le catalogue KEV avant d'envisager un correctif"
    ],
    "rap": "Croisez trois informations : la gravité théorique, la probabilité d'exploitation et l'exploitation déjà constatée."
   },
   {
    "num": "J2-18",
    "p": 74,
    "q": "Parmi ces mesures, lesquelles relèvent d'un « correctif virtuel » pour un équipement biomédical non patchable ? (2 bonnes réponses)",
    "o": [
     "Installer directement le correctif du fabricant sur l'équipement, sans attendre sa validation",
     "Isoler l'équipement dans une zone réseau cloisonnée et surveillée",
     "Restreindre strictement les comptes et les protocoles autorisés à dialoguer avec l'équipement",
     "Débrancher définitivement l'équipement du réseau sans concertation médicale"
    ],
    "rap": "Un correctif virtuel réduit l'exposition sans modifier le logiciel de l'équipement.",
    "multi": true,
    "k": 2
   },
   {
    "num": "J2-19",
    "p": 82,
    "q": "Un agent de Novaria clique sur un lien dans un message de phishing, s'en rend compte quelques secondes après, et hésite à le signaler par peur d'une sanction. Quelle est la meilleure politique à mettre en place pour éviter cette hésitation ?",
    "o": [
     "Sanctionner systématiquement tout clic sur un lien de phishing, sans distinction, pour dissuader les employés de recommencer et montrer l'exemple à toute l'équipe",
     "Ne jamais communiquer sur les incidents de phishing, pour éviter d'inquiéter les employés",
     "Une culture juste qui distingue l'erreur humaine du signalement tardif ou de la dissimulation volontaire, cette dernière seule étant sanctionnée",
     "Demander à chaque employé de vérifier lui-même, sans aide informatique, si son poste est compromis"
    ],
    "rap": "Demandez-vous quel comportement la politique encourage : parler vite, ou se taire ?"
   },
   {
    "num": "J2-20",
    "p": 84,
    "q": "Parmi ces affirmations sur la sensibilisation des employés, lesquelles sont exactes ? (2 bonnes réponses)",
    "o": [
     "Une politique de sécurité sans procédure associée laisse l'employé sans geste concret à poser",
     "Reconnaître un message suspect se fait toujours sur un seul signal suffisant à lui seul",
     "Une culture qui sanctionne systématiquement l'erreur retarde la détection des incidents réels",
     "Le typosquatting d'un nom de domaine n'a aucun rapport avec la reconnaissance d'un message suspect"
    ],
    "rap": "Méfiez-vous des affirmations trop générales, et repensez au lien entre règle, geste et culture.",
    "multi": true,
    "k": 2
   },
   {
    "num": "J2-21",
    "p": 91,
    "q": "Novaria veut protéger un compte administrateur contre un site de phishing qui relaie le code saisi par l'utilisateur. Quel second facteur offre la meilleure résistance ?",
    "o": [
     "Un code envoyé par courriel à l'adresse professionnelle de l'administrateur",
     "Un code à six chiffres envoyé par SMS sur le téléphone professionnel de l'administrateur",
     "Un code temporaire saisi depuis une application mobile, valable pendant trente secondes",
     "Une clé matérielle FIDO2, qui n'authentifie que l'adresse exacte du site enregistré"
    ],
    "rap": "Le faux site relaie tout ce que l'utilisateur peut recopier. Cherchez le facteur que l'on ne peut pas recopier."
   },
   {
    "num": "J2-22",
    "p": 100,
    "q": "Le service informatique de Novaria présente fièrement une réplication en temps réel de MédiNova vers un second site, comme garantie contre toute perte de données. Pourquoi cette garantie est-elle incomplète ?",
    "o": [
     "Parce qu'une réplication est toujours plus lente qu'une sauvegarde classique, ce qui la rend inutilisable pour les données de santé du patient en urgence",
     "Parce que la réplication ne fonctionne que pour les fichiers de moins de 1 Go",
     "Parce qu'un second site est nécessairement moins sécurisé que le premier",
     "Parce qu'un rançongiciel qui chiffre les fichiers du site principal verrait ces fichiers chiffrés recopiés tels quels vers le second site"
    ],
    "rap": "Une réplication recopie l'état présent. Demandez-vous ce qui se passe quand cet état est mauvais."
   },
   {
    "num": "J2-23",
    "p": 103,
    "q": "D'après le score d'audit fictif de Novaria, quelles mesures faut-il prioriser en premier au vu du rapport effort/urgence ? (2 bonnes réponses)",
    "o": [
     "Réécrire entièrement MédiNova avec une nouvelle architecture",
     "Généraliser le MFA sur les comptes à privilèges restants",
     "Remplacer tous les équipements biomédicaux non patchables",
     "Retirer les droits administrateur complets aux comptes de service qui n'en ont pas besoin"
    ],
    "rap": "Croisez deux critères : l'écart à combler et l'effort nécessaire. Cherchez les gains rapides.",
    "multi": true,
    "k": 2
   },
   {
    "num": "J2-24",
    "p": 106,
    "q": "Dans la politique de Novaria, quelle formulation rend l'obligation « ne jamais partager son mot de passe » réellement applicable ?",
    "o": [
     "Il est recommandé de faire preuve de prudence et de bon sens dans la gestion de ses identifiants au quotidien.",
     "Ne jamais communiquer son mot de passe, même au service informatique : une demande de ce type est un signalement.",
     "Les mots de passe doivent être sécurisés conformément aux bonnes pratiques générales en vigueur dans l'organisation.",
     "Chacun est responsable de la sécurité de son poste de travail et de ses comptes personnels, sans exception ni délai."
    ],
    "rap": "Une obligation applicable dit quoi faire dans un cas précis, et ce qu'il faut signaler."
   },
   {
    "num": "J2-25",
    "p": 112,
    "q": "Un développeur désactive la vérification du certificat pour un test, puis oublie de la réactiver. Quel risque principal introduit-il ?",
    "o": [
     "Le chiffrement devient plus lent, mais les données restent protégées.",
     "Un intermédiaire peut se faire passer pour le serveur sans que le client le détecte.",
     "La session ne peut plus utiliser TLS 1.3 et repasse en clair automatiquement.",
     "Les clés de session sont enregistrées sur le serveur, sans effet pour le client."
    ],
    "rap": "Un certificat sert à prouver l'identité du serveur. Demandez-vous ce qui se passe si plus personne ne la contrôle."
   },
   {
    "num": "J2-26",
    "p": 118,
    "q": "Une même clé de chiffrement protège les archives du service et sert aussi à signer les bons de commande. Quel est le problème principal ?",
    "o": [
     "Une fuite de cette clé expose à la fois la confidentialité des archives et la capacité à falsifier des bons de commande.",
     "La clé est plus lente à utiliser, ce qui ralentit le service d'archivage.",
     "La clé doit être renouvelée chaque année, ce qui coûte du temps au service.",
     "La clé ne peut pas être stockée dans un module matériel, donc elle est moins sûre."
    ],
    "rap": "Une clé, un usage. Demandez-vous ce que l'on perd si cette clé est volée."
   },
   {
    "num": "J2-27",
    "p": 126,
    "q": "Une faille notée 9,8 sur 10 concerne un logiciel de gestion de stock installé sur un serveur isolé, sans accès Internet. Une autre, notée 6,1, touche le portail public. Que faut-il faire en premier ?",
    "o": [
     "Traiter la faille notée 9,8 en premier, parce que son score est le plus élevé.",
     "Attendre que les deux failles soient publiées dans le catalogue des failles exploitées.",
     "Traiter la faille du portail public, car son exposition peut compenser sa gravité plus faible.",
     "Ignorer les deux, car le serveur isolé et le portail ne sont pas dans le périmètre du plan."
    ],
    "rap": "Un score mesure la gravité, pas l'exposition. Demandez-vous laquelle des deux failles un attaquant peut atteindre."
   },
   {
    "num": "J2-28",
    "p": 135,
    "q": "Un service de consultation de dossiers n'est accessible que depuis le réseau local, sans identifiant demandé. Pourquoi cette protection ne suffit-elle pas ?",
    "o": [
     "Le service ne peut pas être consulté depuis un poste du réseau local sans identifiant.",
     "Le réseau local est toujours chiffré, donc le service n'a pas besoin d'authentification.",
     "Un service interne est protégé par la loi, ce qui dispense de toute vérification technique.",
     "Un poste compromis sur le réseau local donne accès au service sans aucune vérification d'identité."
    ],
    "rap": "Être sur le réseau n'est pas prouver qui l'on est. Pensez au principe du Zero Trust."
   },
   {
    "num": "J2-29",
    "p": 155,
    "q": "Le cours FM02 reprend votre fiche « menaces × impacts ». Qu'en fait-il d'abord ?",
    "o": [
     "Il en tire les risques à traiter, puis les règles de la PSSI",
     "Il la remplace par un audit technique des pare-feux de l'hôpital",
     "Il la classe avec les archives, car elle sert à noter FM01",
     "Il l'envoie à la CNIL, qui vérifie la liste des menaces retenues"
    ],
    "rap": "Repensez à l'ordre des cours : identifier, décider, contrôler, configurer."
   }
  ]
 }
};
