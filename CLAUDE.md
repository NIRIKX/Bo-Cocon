# Consignes pour Claude — site Bo’Cocon

## Façon de travailler avec le propriétaire du site
- Toujours répondre en français, simplement, sans jargon technique.
- Dès que le propriétaire propose une idée ou une modification, la réaliser et la mettre
  en ligne directement (commit + push), sans attendre son feu vert.
- Avant de pousser, vérifier le rendu (captures Playwright ordinateur + téléphone, en
  local) : chaque push sur la branche de travail met aussitôt le site en ligne.

## Le site en ligne (Cloudflare)
- **En ligne sur https://bococon.fr** (et www.bococon.fr), branchés le 07/12/2026 (vérifié
  par le propriétaire). Site sur Cloudflare depuis le 06/12/2026 ; Streamlit abandonné
  (l’appli ne s’ouvrait plus sur les téléphones depuis le 04/12/2026) : app.py,
  requirements.txt, .streamlit/ et le code du site « intégré » (js/main.js, `.st-page`)
  enlevés le 07/12/2026, appli Streamlit supprimée par le propriétaire le même jour (Netlify écarté le 24/10/2026 : son offre gratuite coupe le site
  quand ses crédits sont épuisés).
- Hébergement : compte Cloudflare « bococon.contact@gmail.com ». Pages étant « legacy » dans
  le tableau de bord, le site est un **Worker** avec des fichiers fixes : projet `bo-cocon`
  (Workers & Pages → Create application → From Git repository → GitHub, accès au seul dépôt
  Bo-Cocon). Commande de construction `sh outils/construire.sh` (ne garde que les `*.html`
  de la racine, `css/`, `js/`, `assets/`, dans `dist/`, qui est dans .gitignore), commande
  de déploiement `npx wrangler deploy`, réglages dans `wrangler.jsonc` (`"name":
  "bo-cocon"`, dossier `./dist`, `"workers_dev": true`). Branche de production :
  `claude/great-cray-oy302g` (Paramètres → Construire ; « main » au départ, d’où un premier
  essai raté) : **chaque push sur cette branche met le site en ligne** en 1 à 2 minutes
  (résultat sur GitHub : vérification « Workers Builds: bo-cocon » du commit).
  bococon.fr et www.bococon.fr ont été ajoutés dans le tableau de bord (Worker bo-cocon →
  Domaines → « Ajouter un domaine »), pas dans wrangler.jsonc : ils restent branchés après
  un push (vérifié par le propriétaire le 07/12/2026). Adresse de secours :
  https://bo-cocon.bococon-contact.workers.dev. Cloudflare enlève « .html » des adresses
  (/formules) : les liens en « formules.html » restent valables (redirection).
- Le réseau de Claude n’ouvre ni bococon.fr ni workers.dev : vérifier en local
  (Playwright), et demander au propriétaire une capture de son téléphone si besoin.
- Domaine **bococon.fr** acheté le 06/12/2026 chez **OVHcloud** : 3 ans (18,70 € TTC, 1re
  année offerte ; renouvellement en décembre 2029 à 7,79 € HT/an), titulaire /
  administrateur / technique : Shannon Gaidoz (47 rue Vivienne, 75002 Paris,
  bococon.contact@gmail.com) ; options DNSSEC et e-mail Zimbra enlevées, aucun hébergement
  ni DNS Anycast, pas d’adresse e-mail en bococon.fr (l’adresse est un Gmail). Serveurs DNS
  chez OVH : **carlane.ns.cloudflare.com** et **yahir.ns.cloudflare.com** (zone Cloudflare
  « active », offre Free ; DNSSEC coupé chez OVH, protection contre le transfert gardée).
- Reste à faire avec la cuisinière : double authentification sur OVH et Cloudflare (sur son
  téléphone), noter ses identifiants (Gmail, OVH, Cloudflare), vérifier chez OVH le
  renouvellement automatique.
- **À rappeler au propriétaire** (il l’a demandé le 07/12/2026) chaque fois qu’on fait la
  liste de ce qui reste à faire : signaler le site à Google (Google Search Console, avec
  bococon.contact@gmail.com, vérification par un enregistrement DNS dans Cloudflare) pour
  qu’il apparaisse plus vite dans les recherches. Pour l’instant on attend que Google le
  trouve tout seul.
- **Quand le propriétaire dit que le site est fini** (pas encore : la cuisinière veut
  peut-être ajouter des choses) : tout regrouper sur `main` (en retard : ancienne fusion
  PR #1) et en faire la branche de production (la branche de travail devient alors un
  brouillon, avec son adresse d’aperçu).

## À faire pour finir (avec le propriétaire)
- Infos de l’entreprise (données par la cuisinière dans sa politique de confidentialité,
  22/11/2026) : Entreprise Individuelle (EI) Shannon Gaidoz, nom commercial BO’COCON,
  SIREN 131 507 774, adresse postale 47 rue de Vivienne, 75002 Paris.
- Site et RGPD : aucun cookie, aucun suivi, rien d’enregistré chez le visiteur, aucun
  site extérieur contacté ; les formulaires préparent seulement un e-mail. Les polices
  (Cormorant Garamond 400/500/600 + italique 400/500, Jost 300/400/500/600 ; licence libre
  SIL OFL, fichiers LICENCE-*.txt) sont rangées dans `assets/fonts/` (`@font-face` en tête
  de css/style.css, lettres « latin » et « latin-ext ») au lieu de Google Fonts (accord du
  propriétaire, 22/11/2026). Ne pas remettre de lien vers Google Fonts.
- Mentions légales et CGV : **reçues le 07/12/2026** (voir « Bas de page » plus bas) :
  SIRET 131 507 774 00019, TVA FR 84 131 507 774 (franchise en base, art. 293 B du CGI),
  RNE, déclaration Services à la Personne n° SAP 131507774, médiateur SMP. Corrigé avec
  son accord le même soir : paiement « par virement bancaire ou CESU préfinancé » (son
  texte avait des crochets de modèle), devenu le 09/12/2026 à sa demande « par virement
  bancaire ou via l’API Tiers de prestation (avance immédiate) » (pas de CESU), e-mail bococon.contact@gmail.com (elle avait mis
  son adresse perso), hébergeur Cloudflare, Inc. (101 Townsend Street, San Francisco, CA
  94107, États-Unis, +1 (650) 319-8930) au lieu de Cloudflare SAS France. Rien à
  inventer : ne changer qu’avec son accord.
- Logo « Services à la personne » (donné par la cuisinière le 07/12/2026, obligatoire pour
  un organisme déclaré, « sans gâcher le site ») : `assets/logo-services-a-la-personne.jpg`
  (recadré, couleurs d’origine), en petit dans une carte blanche `.sap-logo` : bas de page
  de toutes les pages (`.footer__sap`, sous l’accroche), accueil à droite de la ligne « 50 %
  … crédit d’impôt immédiat » (`.hero__sap`, 56 px, 46 sur téléphone, 40 sous 380 px où
  le texte passe sur 3 lignes sans `<br>`), carte « Transparence légale et confiance » de
  Mes engagements (`.pledge__sap`).
- Carte cadeau numérique (idée de la cuisinière, faite le 07/12/2026 avec l’accord des
  deux) : chaque commande d’Offrir reçoit un numéro de 6 chiffres au hasard, sans espace
  (`newCardNumber`, js/main.js ; « BC-AAMM-NNNN » jusqu’au 13/12/2026, raccourci à la demande
  de la cuisinière : « seulement des numéros »), écrit dans l’e-mail et dans son objet
  (« n° 482917 »). Les anciennes cartes en BC-… restent valables (champ libre dans l’atelier). En bas de l’e-mail, un lien
  « Réservé à Bo’Cocon » ouvre la page privée `carte-cadeau.html` (en-tête `prive: oui` :
  pas d’ouverture animée, `noindex`, pas dans le menu) avec la commande déjà remplie (les
  infos passent après le `#` de l’adresse, jamais envoyées au serveur ; depuis le 13/12/2026
  codées en base64 « url » + « .numéro » (`giftEncode` / `giftDecode`, js/main.js) : rien que
  lettres, chiffres, « - », « _ », car la cuisinière recevait un lien non cliquable avec l’ancien
  format #n=…&formule=… ; les anciens liens restent lus). Cadenas : un code
  de 10 chiffres choisi par la cuisinière le 07/12/2026 (elle voulait plus solide que le
  premier, à 4 chiffres), connu d’elle et du propriétaire (tous deux y ont accès), **jamais
  écrit dans le dépôt** : seulement son empreinte lente (`LOCK` dans js/main.js : PBKDF2
  SHA-256, 600 000 tours, sel aléatoire ; espaces, points, tirets et majuscules ignorés).
  Pour le changer : `hashlib.pbkdf2_hmac("sha256", code, sel, 600000).hex()` en Python avec
  un nouveau sel. Le site n’ayant pas de serveur, ce n’est pas un coffre-fort : la vraie
  garantie est le numéro, vérifié à la réservation (une fausse image peut toujours se
  fabriquer sans le site). Une fois le paiement reçu, elle
  vérifie les infos, la carte se dessine (`canvas` 1600×1000, arche « B », couleurs du site)
  et elle l’envoie (« Envoyer la carte » = partage du téléphone, WhatsApp, e-mail…) ou la
  télécharge en image (PNG). Date de validité facultative. Étape 3 d’Offrir changée en
  conséquence. Styles `.atelier…` dans css/style.css.
- Paiement (demandé par le propriétaire le 07/12/2026, rien de fait) : aujourd’hui, pas de
  paiement sur le site (virement ou API Tiers de prestation = avance immédiate, d’après les
  CGV : elle passe donc par l’avance immédiate de l’Urssaf, 09/12/2026). Expliqué : avec
  l’avance immédiate du crédit d’impôt, le client paie sa moitié à l’Urssaf (pas au site) ;
  un paiement par carte (lien Stripe / SumUp envoyé par elle, ou bouton « Payer » sur le
  site) servirait surtout aux cartes cadeaux et aux clients sans avance immédiate ; compte
  à ouvrir par elle (SIRET, RIB, identité) ; CGV et confidentialité à compléter avec son
  accord. Questions posées : avance immédiate → oui (réponse du
  09/12/2026) ; encore attendu : carte pour tout ou seulement les cartes cadeaux ? a-t-elle
  déjà une appli de paiement ?
- Autonomie de la cuisinière (question du propriétaire, 17/12/2026) : une fois le site fini,
  elle veut pouvoir le modifier seule (décor de Noël, couleurs, textes…) sans passer par lui.
  Proposé : (1, conseillé) son propre accès à Claude (appli Claude, partie « Code », abonnement
  payant) sur le dépôt : elle écrit ce qu’elle veut, Claude le fait sur le brouillon (adresse
  d’aperçu), puis le met en ligne quand elle dit oui ; avec une petite fiche d’exemples ;
  (2) un petit espace d’administration (formulaires pour textes, prix, photos, connexion GitHub)
  + thèmes préparés à l’avance (Noël…) à activer d’un clic : gratuit mais plus limité ;
  (3) Wix / Squarespace : déconseillé (payant, tout à refaire, perte de l’ouverture et de la
  carte cadeau). Le propriétaire veut **d’abord en parler** : ne rien mettre en place avant
  son accord (17/12/2026). **Choix du propriétaire (17/12/2026) : un espace de réglages à
  elle (pas son propre Claude)**, où elle peut vraiment tout changer, puis un bouton
  « mettre en ligne ». À dessiner avec lui avant de faire quoi que ce soit. Proposé :
  espace sur mesure bococon.fr/reglages (connexion par code reçu par e-mail), rubriques
  comme le site (textes, formules et prix, photos, couleurs, décors de saison, bandeau
  d’annonce, pages légales), aperçu en direct, brouillon, « Mettre en ligne », retour à
  une version d’avant ; contenu sorti des pages vers un fichier de contenu lu par
  outils/generer_pages.py ; ou bien un outil tout prêt (gratuit, moins simple).
  **Choisi le 17/12/2026 : sur mesure, avec « vraiment tout dedans »** (blocs compris).
  Plan proposé par étapes : 1) contenu sorti des pages (site identique) ; 2) page de
  réglages + aperçu ; 3) connexion par code e-mail + enregistrer / mettre en ligne
  (brouillon → en ligne) ; 4) couleurs, décors, bandeau ; 5) blocs ; 6) versions d’avant ;
  7) essai avec elle + fiche. Attendre son feu vert pour commencer.
- Propriété : aujourd’hui le dépôt est sur le compte GitHub du propriétaire ; il veut que
  le site appartienne à sa cousine (Bo’Cocon), qui ne sait pas gérer la technique.
  Proposé : tout au nom de l’entreprise avec l’adresse bococon.contact@gmail.com (compte
  chez le vendeur du domaine, compte Cloudflare, organisation GitHub « Bo’Cocon » dont elle
  et lui sont tous deux propriétaires, dépôt transféré dedans), plus une petite fiche pour
  elle (identifiants, renouvellement du domaine). À décider avec eux à la fin ; après un
  transfert du dépôt, il faudra redonner l’accès à Claude et relier de nouveau le dépôt
  au projet Cloudflare.

## Repères techniques
- Site statique à plusieurs pages (demande de la cuisinière, 21/11/2026 : « moins de trop
  d’informations », chaque partie dans son onglet) : `index.html` (accueil = **seulement le
  héros** — titre « Un cocon de douceur… », texte, boutons, 50 %, arche « B » — sur un seul
  écran, sans rien à faire défiler ; le reste passe par les onglets du haut (demande de la
  cuisinière, 21/11/2026). Sur l’accueil, le pied de page se réduit à sa dernière ligne
  (© · Mentions légales · CGV · confidentialité ; sous 560 px de large, sur deux lignes
  centrées, `--foot-h: 58px`) ; sur téléphone l’arche « B » passe en petit au-dessus du
  titre, avec la petite marmite qui tourne (`.badge`) à sa gauche (à garder : la cuisinière
  l’a réclamée), et disparaît sous 600 px de haut. Règles `body[data-page="index"]` dans
  css/style.css ; vérifié sans défilement de 1920×1080 à l’iPhone SE), `concept.html` (concept, parcours, déroulé,
  engagements), `formules.html` (bocaux, option bocaux, crédit d’impôt), `reserver.html`,
  `offrir.html`, `contact.html`, `mentions-legales.html`, `cgv.html`, `confidentialite.html`,
  `carte-cadeau.html` (page privée, voir « Carte cadeau numérique ») ; `css/style.css`,
  `js/main.js`, `assets/`.
- **Les pages de la racine sont fabriquées** : ne jamais les modifier directement.
  Modifier `pages/<nom>.html` (contenu de la page, avec en tête titre / description /
  menu) ou `pages/_gabarit.html` (tout ce qui est commun : en-tête, menu, ouverture, pied
  de page), puis lancer `python3 outils/generer_pages.py` (vérifier :
  `python3 outils/generer_pages.py --verifier`). Le menu marque la page en cours
  (`data-nav` → `aria-current="page"`) ; `<body data-page="<nom>">`.
- Choix transmis d’une page à l’autre par l’adresse : bouton « Réserver » au dos d’un bocal
  → `reserver.html?formule=…` (ou `?complement=…` pour Douces énergies / Les courses) ;
  « C’est pour offrir » → `offrir.html?formule=…&extras=…` (js/main.js : `prefill`).
- Prix des formules (repris des maquettes du propriétaire) : Douces énergies 60 €,
  Première lueur 180 €, Semaine allégée 250 €, Cocon mois d’or 900 € — moitié prix après
  crédit d’impôt immédiat. Sur les bocaux, « À PARTIR DE … € » (prix avant crédit d’impôt, texte en arc
  `.jar__arc`) a été agrandi à la demande de la cuisinière (17,5 px au lieu de 14).
- Bocaux (choix du propriétaire) : en haut les 3 formules, de la moins chère à la plus chère
  (demande de la famille) : Première lueur, Semaine allégée, Cocon mois d’or
  (`.formulas--main`), même ordre dans les choix de Réserver et d’Offrir ; puis « + Pour compléter votre formule » avec
  Douces énergies (des en-cas, à partir de 60 €) et Les courses (faites par la cuisinière,
  à partir de 50 €, soit 25 € après crédit d’impôt) (`.formulas--extras`). Ces deux compléments ne se réservent ni ne s’offrent seuls :
  dans « Réserver » et « Offrir », ce sont des cases (`.addon`), actives seulement quand une
  formule est choisie. Les courses ont droit au crédit d’impôt comme le reste
  (`data-credit="1"`, choix du propriétaire).
- Dos des bocaux (`.jar__list`, contenu donné par le propriétaire) : Première lueur = 4 repas
  (entrée + plat), nettoyage, 2 à 3 h en moyenne ; Semaine allégée = 6 repas, 1 collation,
  nettoyage, environ 4 h ; Cocon mois d’or = 4 prestations d’environ 4 h chacune, puis « À
  chaque prestation : » et, ligne par ligne comme Semaine allégée, 6 repas, 1 collation,
  le nettoyage (choix du propriétaire) ; une collation = « un des en-cas de Douces
  énergies » (précision en italique `.jar__hint` sous la collation, demandée par la famille ;
  Cocon et Semaine en `.jar__sheet--dense`, Cocon aussi `--denser` pour que tout tienne) ; Douces énergies = 3 en-cas au choix, « 100 % fait
  maison, équilibrés, riches en nutriments essentiels » (mots de la cuisinière), par exemple
  granola, overnight skyr, pancakes, compotes, dattes snickers, barres chocolatées saines
  (liste plus large au dos : `.jar__sheet--dense`) ; Les courses = 0 % de
  charge mentale, « Je fais les courses à votre place » (au « je », choix du propriétaire).
  Au dos : le nom, le contenu et le bouton, sans « Ce qui est compris » ni prix (choix du
  propriétaire).
  Bouton « Réserver » au dos de chaque bocal (`[data-reserve]`) : mène à Réserver avec la
  formule déjà choisie (pour un complément : coché dès qu’une formule est choisie).
- Option bocaux (consigne, texte donné par la cuisinière) : bloc `#option-bocaux` sous les
  bocaux, à la place de l’ancienne phrase sur le crédit d’impôt (le bandeau juste dessous
  suffit). Incluse dans Semaine allégée et Cocon mois d’or, 15 € par prestation avec
  Première lueur ; caution de 80 € (chèque non encaissé) avant la première prestation. Au
  dos de ces 3 bocaux, un lien `.jar__option` y mène. Avantages : Zéro achat, Conservation
  saine (remplace « Gain de place », demande de la cuisinière), Du four à la table. La clause juridique (consigne et
  caution) va dans les CGV / le devis, pas sur le site. Pas encore de case « option bocaux » dans Réserver / Offrir.
- Bandeau du crédit d’impôt (`#credit-impot`, formules.html) : sous le texte, phrase « Ce
  service est mis en place par l’Urssaf et la Direction générale des Finances publiques. Vous
  trouverez les informations supplémentaires ici. » ; « ici » ouvre la suite (`<details
  class="tax__more">`, sans JS) : informations obligatoires sur l’avance immédiate, texte
  donné par la cuisinière le 03/12/2026 (adhésion pas obligatoire, conditions, fonctionnement,
  48 h, contact = l’organisme de services à la personne), avec un lien « plafonds de crédit
  d’impôt » vers impots.gouv.fr/portail/particulier/emploi-domicile. Le « 50 % » reste en
  place à l’ouverture (`align-items: start` + `margin-top` de `.tax__figure`). Un « * » à
  la fin du titre du bandeau (`.tax__star`) mène aux conditions en bas de la partie suivante.
- Avance immédiate (`#avance-immediate`, formules.html, juste sous le bandeau, fond lin) :
  informations imposées par l’Urssaf, données par la cuisinière le 09/12/2026 (« seulement
  dans l’onglet crédit d’impôt », « un truc sympa ») : titre « L’avance immédiate, comment ça
  marche ? », carte blanche avec le logo officiel de l’Urssaf dans ses couleurs (fichier
  envoyé par la cuisinière le 09/12/2026, `assets/logo-urssaf.png`, 550×103, fond
  transparent, sans baseline), puis en texte la baseline « Au service de notre protection
  sociale » (`.avance__baseline`, demandée : « logo et baseline Urssaf ») et « L’avance
  immédiate, un service proposé par l’Urssaf. » ; frise J · Validation (de la demande de
  paiement (sous 48 h), confirmé par elle) / J+2 · Prélèvement / J+3 · Paiement
  (`.avance__days`) ;
  5 étapes (`.avance__steps`, fond taupe : Vous êtes inscrit, Une demande chaque mois, Vous
  êtes prévenu, 48 h pour valider, L’organisme est payé ; l’une sous l’autre sous 1100 px)
  + « Service gratuit et facultatif… » ; « Cadre réglementaire » (`.avance__rules`, arrêté
  du 17 mars 2015, 4 points) ; texte légal « * Les prestations éligibles… » en petit
  (`#avance-mentions`). Textes mis tels quels.
- Pages et menu : Accueil (`./`, ajouté le 21/11/2026 : sans lui, le propriétaire croyait
  que la première page — titre et grand « B » — avait disparu), Le concept (`concept.html` : `#approche`, `#parcours`, `#deroule` fond
  taupe clair, `#engagements` fond lin), Formules (`formules.html` : `#formules`,
  `#option-bocaux`, `#credit-impot`), Commander (lien vers `reserver.html`,
  `data-nav="commander"`, marqué sur les pages Réserver et Offrir : regroupe Réserver et
  Offrir, essai demandé par la cuisinière le 22/11/2026, mot proposé par Claude), Contact,
  avec des sous-parties (`.nav__sub`) : sous Le concept « Mon parcours, Le déroulé, Mes
  engagements », sous Formules « L’option bocaux, Le crédit d’impôt », sous Commander
  « Réserver, Offrir » (séparées par un
  simple espace sur téléphone, sans point). Sur téléphone, elles sont écrites en petit sous
  le titre dans le menu ; sur ordinateur, un petit menu apparaît au survol de la souris (ou au clavier), avec une
  petite flèche ; il se replie après un choix ou avec Échap (`.is-folded`, js/main.js) et
  se rouvre au survol suivant. Au clavier, la section choisie reçoit le focus
  (`focusSection`). Le menu du téléphone s’ouvre toujours par le haut et tient sur les
  téléphones couchés (règles `max-height` 620 / 520 / 360 / 300 px ; sous 300 px de haut,
  « Accueil » est caché, le logo juste au-dessus y mène) ; sous 300 px de large, les
  sous-parties passent l’une sous l’autre. Mot à ne pas couper : `<span class="nowrap">`
  (pas de trait d’union insécable U+2011, absent de la police Cormorant).
- Le concept (`#approche`) : 3 points « Fait maison, chez vous », « Pour le post-partum »
  (au lieu de « Pensé pour le post-partum », demande de la cuisinière), « Pour toute la
  famille ». Le déroulé : 01 « Un premier échange » (« On fait connaissance », puis
  « Faisons connaissance » le 22/11/2026 ; changé encore le 25/11/2026 « au cas où » à la
  demande du propriétaire, mot proposé par Claude, sans « connaissance » ; texte dessous :
  « Pour comprendre vos besoins, vos envies et le rythme de votre foyer. »), 02 « Un menu
  sur-mesure », 03 « Je cuisine chez vous ». Le texte du haut de la page dit encore
  « faire connaissance avec bébé » (pas touché).
- CSS : le bloc `@media (max-width: 900px)` contient aussi `.pillars, .steps`, `.tax__inner`
  et `.footer__grid` (une colonne sur tablette / téléphone) ; en ajoutant des règles,
  ne pas le refermer avant elles (erreur faite puis corrigée le 22/11/2026).
- « Mes engagements » : charte éthique et professionnelle envoyée par la cuisinière,
  condensée à sa demande en 4 cartes (`.pledges` / `.pledge`) : Respect et bienveillance
  (intimité, sans jugement, écoute ; carte large, 3 colonnes), Sécurité alimentaire et
  traçabilité (normes HACCP), Nutrition sur-mesure pour le post-partum, Transparence légale
  et confiance (Services à la Personne, tarifs clairs). Son nom, Shannon Gaidoz, y figure
  (donné par elle dans la charte). Sur la page `concept.html`.
- Offrir est une page à part (choix du propriétaire). Dans Réserver, le bouton
  « C’est pour offrir » (`[data-gift-switch]`, lien vers `offrir.html`) emmène à Offrir en
  reprenant la formule et les compléments déjà choisis.
- Sections « Réserver » (demande de réservation) et « Offrir » (carte cadeau) : aperçu en
  direct + e-mail prérempli vers bococon.contact@gmail.com (`js/main.js`), pas de paiement
  en ligne. Sous le bouton (`.form-note`) : « En cliquant, un e-mail déjà rempli s’ouvre
  dans votre messagerie : vous n’avez plus qu’à l’envoyer. » (demande de la cuisinière,
  22/11/2026 : dire clairement que l’e-mail est prérempli), puis, sur ordinateur seulement,
  « Rien ne s’ouvre ? Écrire depuis Gmail » (`[data-gmail]`, même e-mail dans Gmail, nouvel
  onglet : quand on lit ses e-mails sur le site de Gmail, l’ordinateur n’a pas de
  messagerie à ouvrir). Fonction `setMail` dans js/main.js. Dessous, en petit
  (`.form-consent`, accord du propriétaire le 22/11/2026, pour le « consentement explicite »
  de la politique de confidentialité) : Réserver « En envoyant cette demande, j’accepte que
  mes informations (y compris mes allergies) servent à préparer ma prestation. », Offrir
  « … servent à préparer la carte cadeau. », plus un lien « Politique de confidentialité ».
  Styles de formulaire partagés :
  `.field`, `.field-row`, `.chips`, `.chip`.
- Barre du haut (`.site-header`) : couleur crème « comme avant » (transparente en haut de
  page, crème une fois défilé ; le propriétaire n’a pas voulu de taupe ni d’autre couleur)
  et un fin trait dessous, toujours visible, pour la séparer de la page (accueil compris).
- Menu sur téléphone (corrigé) : l’ouverture du menu ne doit rien changer d’autre que le
  menu. Jamais d’`overflow` sur `html` / `body` à l’ouverture, jamais de `backdrop-filter`
  sur l’en-tête en dessous de 900 px — sinon, après avoir fait défiler, l’en-tête sort de
  l’écran et le menu se réduit à 68 px. Le défilement derrière le menu est bloqué en JS
  (`touchmove` / `wheel` sur l’en-tête). Le body utilise `overflow-x: clip`.
  Tests Playwright : toucher avec `touchscreen.tap(x, y)` (`locator.tap()` fait défiler la
  page tout seul) et faire défiler au doigt avec `Input.dispatchTouchEvent` (CDP).
- Défilement en douceur (`scroll-behavior: smooth`) seulement une fois la page chargée
  (`html.smooth-scroll`, ajouté par js/main.js après `load`) : en arrivant par le menu sur
  une partie d’une autre page (concept.html#engagements), la page s’ouvre directement au
  bon endroit. Avant, elle s’ouvrait en haut puis glissait jusqu’en bas (remarque de la
  cuisinière, 09/12/2026 : « comme si ça défilait d’une page à l’autre »).
- **Changement de page sans rechargement** (09/12/2026 ; le fondu ci-dessous n’avait pas
  suffi : le propriétaire voyait toujours un écran noir entre deux pages, « repoussant ») :
  js/main.js intercepte les liens vers les pages du site, va chercher la page (préchargée
  dès que le doigt touche le lien ou que la souris le survole), remplace seulement `<main>`
  avec un fondu (`main.is-leaving` / `.is-entering`, 0,16 s), met à jour le titre, la
  description, `body[data-page]` et `aria-current` du menu, puis l’adresse (`pushState` ;
  bouton Retour géré, hauteur retenue dans l’historique). En-tête et pied de page restent en
  place (pied identique sur toutes les pages). Au moindre souci : chargement normal.
  **Tout code qui dépend du contenu d’une page doit aller dans `initPage()`** (relancée
  après chaque changement). Tests Playwright : `waitForNavigation` se résout aussi sur ces
  changements, mais `addInitScript` ne se relance pas (pas de nouveau document).
  Reflet bleu des liens touchés enlevé (`-webkit-tap-highlight-color: transparent`).
- Passage d’une page à l’autre (chargement complet) : fondu doux de 0,3 s (`@view-transition { navigation: auto }`,
  sauf « mouvement réduit » ; Chrome / Android récents, Safari 18.2+, ignoré ailleurs), au lieu
  de l’écran vide (noir en mode sombre) que le propriétaire voyait entre deux pages
  (09/12/2026, « ça fait mal aux yeux »). Aussi : `color-scheme: light` (CSS + `<meta>`) et
  fond crème sur `html`, pour que le téléphone en mode sombre garde un fond clair. Pas de
  `view-transition-name` sur l’en-tête (risque de casser le menu du téléphone, voir plus haut).
- « Mon parcours » (frise chronologique sans logo, de gauche à droite ; de haut en bas sous
  760 px ; texte donné par le propriétaire, au « je ») : « Mes études » — Diplômée en
  hôtellerie-restauration ; « Expérience » — 10 ans de métier en restauration (mots de la
  cuisinière, 21/11/2026) ; naissance de son petit garçon en 2023, puis l’envie de créer
  une entreprise qui lui corresponde : Bo’Cocon. Rien d’autre à inventer (pas de prénom,
  pas de lieu).
- Bas de page : à droite, à la place de la phrase sur le crédit d’impôt (demande de la
  cuisinière), trois liens discrets « Mentions légales · CGV · Politique de
  confidentialité » (`.footer__legal` ; sous 380 px, « Confidentialité » seul :
  `.footer__long` / `.footer__short`) vers les pages `mentions-legales.html`, `cgv.html` et
  `confidentialite.html` (`.legal-page`, avec en bas « Voir aussi » vers les deux autres :
  `.legal-page__see`). Politique de confidentialité : texte RGPD donné par la cuisinière le
  22/11/2026, mis tel quel (7 parties, styles `.legal-page__body h2 / ul /
  .legal-page__aim`). Mentions légales et CGV : un seul document « Mentions légales et
  Conditions Générales de Vente (CGV) » donné par elle le 07/12/2026, mis tel quel
  (partie 1 → `mentions-legales.html`, 4 rubriques ; partie 2 → `cgv.html`, articles 1 à 9),
  avec seulement de petites corrections (espaces, accents, « règlement », « nets »).
  Bas de page resserré à la demande de la cuisinière (22/11/2026) : moins de marges,
  « Navigation » sur deux colonnes (`.footer__list--nav`) ; sur l’accueil, la barre fait
  46 px (50 sur tablette, 58 sous 560 px de large, sur deux lignes).
- Ouverture (intro) : les battants au « B » s’ouvrent (à garder absolument : le propriétaire
  y tient), puis le Pic Saint-Loup et la Vaunage au trait (soleil, 9 villages, « Du Pic
  Saint-Loup » / « à la Vaunage »). Accélérée à sa demande : environ 5,5 s au lieu de 7,2 s.
  Timings dans `css/style.css` (`.intro…`), sécurité JS à 7,5 s. Plus de bouton « Passer »
  (enlevé le 07/12/2026, demande de la cuisinière) : un clic ou un toucher n’importe où, la
  molette ou Échap la passent toujours.
- Coordonnées : bococon.contact@gmail.com · 07 81 18 86 07 · du Pic Saint-Loup à la
  Vaunage.
