# Consignes pour Claude — site Bo’Cocon

## Façon de travailler avec le propriétaire du site
- Toujours répondre en français, simplement, sans jargon technique.
- Dès que le propriétaire propose une idée ou une modification, la réaliser et la mettre
  en ligne directement (commit + push), sans attendre son feu vert.
- Avant de pousser, vérifier le rendu (captures Playwright ordinateur + téléphone,
  site seul et dans Streamlit).

## Plan de mise en ligne (décidé avec le propriétaire)
1. **Pendant la construction** : le site est affiché sur Streamlit
   (https://bo-cocon.streamlit.app), qui suit la branche de travail
   `claude/great-cray-oy302g`. On y pousse toutes les modifications.
2. **Quand le propriétaire dit que le site est fini** (pas encore : la cuisinière veut
   peut-être ajouter des choses) : regrouper tout le travail sur la branche `main`, puis
   l’aider à créer le site sur **Cloudflare Pages** (choisi à la place de Netlify le
   24/10/2026 : visites illimitées, 500 mises à jour par mois, pas de risque de site coupé ;
   le gratuit de Netlify, 300 crédits, coupe le site quand ils sont épuisés). Branche de
   production : `main`.
   Ne publier que les fichiers du site (les `*.html` de la racine, `css/`, `js/`,
   `assets/`), pas `app.py`, `pages/`, `outils/`, `CLAUDE.md`, `README.md` : c’est ce que
   fait `outils/construire.sh` (prêt depuis le 29/11/2026). Réglages Cloudflare Pages :
   préréglage « Aucun », commande de construction `sh outils/construire.sh`, répertoire de
   sortie `dist` (`dist/` est dans .gitignore). Proposé au propriétaire le 29/11/2026
   (il préfère attendre : rien à faire tant qu’il ne le demande pas) :
   créer le projet Cloudflare tout de suite (compte au nom de l’entreprise,
   bococon.contact@gmail.com), avec pour l’instant la branche de travail
   `claude/great-cray-oy302g` comme branche de production (`main` est en retard : ancienne
   fusion PR #1) ; l’adresse gratuite bo-cocon.pages.dev remplacerait Streamlit. À la fin :
   tout regrouper sur `main`, passer la branche de production sur `main` (la branche de
   travail devient le brouillon, adresse d’aperçu), puis relier bococon.fr. Cloudflare Pages enlève « .html » des adresses (/formules) : les
   liens en « formules.html » restent valables (redirection).
   **Fait le 06/12/2026** (Streamlit ne s’ouvrait plus sur téléphone) : compte Cloudflare
   « bococon.contact@gmail.com » ; dans le tableau de bord, Pages est devenu « legacy », le
   site est donc un **Worker** avec des fichiers fixes : projet `bo-cocon` (Workers & Pages
   → Create application → From Git repository → GitHub, accès au seul dépôt Bo-Cocon),
   commande de construction `sh outils/construire.sh`, commande de déploiement
   `npx wrangler deploy`, réglages dans `wrangler.jsonc` (`"name": "bo-cocon"`, dossier
   `./dist`) ; branche de production réglée sur `claude/great-cray-oy302g` (Paramètres →
   Construire → Branche de production ; « main » au départ, d’où un premier essai raté).
   Chaque push sur cette branche met le site à jour.
3. Ensuite : relier le domaine **bococon.fr** (celui de la carte de visite). Décidé avec le
   propriétaire le 06/12/2026 : le domaine s’achète chez **OVHcloud** (environ 10 € TTC par
   an ; au nom de l’entreprise, avec bococon.contact@gmail.com, renouvellement automatique,
   sans les options d’hébergement ou d’e-mail proposées), le site va sur **Cloudflare
   Pages** (en fait un Worker, voir plus haut). **bococon.fr acheté le 06/12/2026** chez
   OVHcloud : 3 ans (18,70 € TTC, 1re année offerte ; renouvellement en décembre 2029 à
   7,79 € HT/an), titulaire / administrateur / technique : Shannon Gaidoz (47 rue Vivienne,
   75002 Paris, bococon.contact@gmail.com) ; options DNSSEC et e-mail Zimbra enlevées,
   aucun hébergement ni DNS Anycast. Double authentification OVH pas encore activée (à
   faire avec la cuisinière, SMS sur son téléphone). Adresse gratuite du site :
   https://bo-cocon.bococon-contact.workers.dev (`"workers_dev": true` dans wrangler.jsonc ;
   marche sur les téléphones, vérifié par le propriétaire le 06/12/2026). bococon.fr ajouté
   dans Cloudflare (offre Free, aucun enregistrement DNS au départ) ; serveurs DNS chez OVH
   remplacés le 06/12/2026 par **carlane.ns.cloudflare.com** et **yahir.ns.cloudflare.com**
   (DNSSEC coupé chez OVH, protection contre le transfert gardée ; le premier essai n’avait
   pas été enregistré, le second oui : « en cours d’activation »). Reste, quand Cloudflare
   dit bococon.fr « actif » : Worker bo-cocon → Domaines → « Ajouter un domaine » →
   bococon.fr, puis www.bococon.fr. Pour le domaine
   nu sur Cloudflare Pages, la gestion du domaine (serveurs DNS) doit passer chez
   Cloudflare : changer les serveurs DNS chez le vendeur du domaine (à demander au
   propriétaire : où il a été acheté, identifiants). Vérifier avant qu’aucune adresse
   e-mail n’utilise bococon.fr (l’adresse actuelle est un Gmail) ; garder les éventuels
   enregistrements e-mail lors du transfert.

## À faire avant la mise en ligne (à la fin, avec le propriétaire)
- Infos de l’entreprise (données par la cuisinière dans sa politique de confidentialité,
  22/11/2026) : Entreprise Individuelle (EI) Shannon Gaidoz, nom commercial BO’COCON,
  SIREN 131 507 774, adresse postale 47 rue de Vivienne, 75002 Paris.
- Site et RGPD : aucun cookie, aucun suivi, rien d’enregistré chez le visiteur, aucun
  site extérieur contacté ; les formulaires préparent seulement un e-mail. Les polices
  (Cormorant Garamond 400/500/600 + italique 400/500, Jost 300/400/500/600 ; licence libre
  SIL OFL, fichiers LICENCE-*.txt) sont rangées dans `assets/fonts/` (`@font-face` en tête
  de css/style.css, lettres « latin » et « latin-ext ») au lieu de Google Fonts (accord du
  propriétaire, 22/11/2026). app.py les intègre dans la page Streamlit (seulement
  « latin », pour alléger). Ne pas remettre de lien vers Google Fonts.
- Mentions légales (obligatoires pour un site professionnel) : la cuisinière a fait ses
  démarches (INPI) ; SIREN et adresse reçus (voir plus haut) ; attendre son SIRET (et, si elle en a un, son numéro de déclaration
  Services à la Personne), son nom ou celui de l’entreprise, une adresse (ou domiciliation),
  et les coordonnées de l’hébergeur (Cloudflare). Rien à inventer : demander chaque info.
- Nom de domaine bococon.fr : pas encore réservé par le propriétaire ; la cuisinière est
  peut-être en train de le faire. Le site peut d’abord tourner sur l’adresse gratuite
  `*.pages.dev`, le domaine se branche ensuite.
- Propriété : aujourd’hui le dépôt est sur le compte GitHub du propriétaire ; il veut que
  le site appartienne à sa cousine (Bo’Cocon), qui ne sait pas gérer la technique.
  Proposé : tout au nom de l’entreprise avec l’adresse bococon.contact@gmail.com (compte
  chez le vendeur du domaine, compte Cloudflare, organisation GitHub « Bo’Cocon » dont elle
  et lui sont tous deux propriétaires, dépôt transféré dedans), plus une petite fiche pour
  elle (identifiants, renouvellement du domaine). À décider avec eux à la fin ; après un
  transfert du dépôt, il faudra redonner l’accès à Claude et mettre à jour Streamlit.
- Vérifier une dernière fois le site sur Cloudflare Pages après la mise en ligne.

## Repères techniques
- Site statique à plusieurs pages (demande de la cuisinière, 21/11/2026 : « moins de trop
  d’informations », chaque partie dans son onglet) : `index.html` (accueil = **seulement le
  héros** — titre « Un cocon de douceur… », texte, boutons, 50 %, arche « B » — sur un seul
  écran, sans rien à faire défiler ; le reste passe par les onglets du haut (demande de la
  cuisinière, 21/11/2026). Sur l’accueil, le pied de page se réduit à sa dernière ligne
  (© · CGV · confidentialité) ; sur téléphone l’arche « B » passe en petit au-dessus du
  titre, avec la petite marmite qui tourne (`.badge`) à sa gauche (à garder : la cuisinière
  l’a réclamée), et disparaît sous 600 px de haut. Règles `body[data-page="index"]` dans
  css/style.css ; vérifié sans défilement de 1920×1080 à l’iPhone SE), `concept.html` (concept, parcours, déroulé,
  engagements), `formules.html` (bocaux, option bocaux, crédit d’impôt), `reserver.html`,
  `offrir.html`, `contact.html`, `cgv.html`, `confidentialite.html` ; `css/style.css`,
  `js/main.js`, `assets/`.
- **Les pages de la racine sont fabriquées** : ne jamais les modifier directement.
  Modifier `pages/<nom>.html` (contenu de la page, avec en tête titre / description /
  menu) ou `pages/_gabarit.html` (tout ce qui est commun : en-tête, menu, ouverture, pied
  de page), puis lancer `python3 outils/generer_pages.py` (vérifier :
  `python3 outils/generer_pages.py --verifier`). Le menu marque la page en cours
  (`data-nav` → `aria-current="page"`) ; `<body data-page="<nom>">` (aussi mis à jour dans
  Streamlit par js/main.js et app.py).
- Choix transmis d’une page à l’autre par l’adresse : bouton « Réserver » au dos d’un bocal
  → `reserver.html?formule=…` (ou `?complement=…` pour Douces énergies / Les courses) ;
  « C’est pour offrir » → `offrir.html?formule=…&extras=…` (js/main.js : `prefill`).
- `app.py` n’existe que pour Streamlit : il met toutes les pages dans un seul document
  (iframe `srcdoc`), chacune dans un bloc `.st-page` ; js/main.js affiche la page demandée
  (`location.protocol === "about:"`, aiguillage des liens « x.html », « x.html#partie »,
  « ?formule=… »). `?page=formules` dans l’adresse Streamlit ouvre directement une page.
  Attention : les ids doivent rester uniques sur l’ensemble des pages. En changeant de
  page, on va tout de suite en haut (`jumpTo`, `behavior: "instant"`) : avec le défilement
  doux, la nouvelle page apparaissait d’abord en bas puis remontait (signalé par le
  propriétaire). Changer `style.scrollBehavior` ne suffit pas dans Chrome. La page
  choisie arrive en fondu (`.st-page.is-entering`).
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
  place à l’ouverture (`align-items: start` + `margin-top` de `.tax__figure`).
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
- E-mail et téléphone dans Streamlit : « rien ne se passe » quand on cliquait (signalé le
  22/11/2026, téléphone et ordinateur) : le cadre de Streamlit n’a pas le droit d’ouvrir
  la messagerie. Correction (js/main.js, `openFromHost`) : les liens `mailto:`, `tel:` et
  « nouvel onglet » sont ouverts depuis la page qui contient le site (window.top, sinon
  window.parent, même adresse que le cadre). Tests : la demande `mailto:` doit partir de
  la page, pas du cadre `about:srcdoc`.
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
- Version de Streamlit bloquée sous 1.69 (`requirements.txt` : `streamlit>=1.36,<1.69`,
  05/12/2026) : depuis 1.68, Streamlit annonce la suppression de `components.html` (à
  remplacer par `st.iframe`, qui ne crée pas le même cadre : js/main.js et `openFromHost`
  seraient à revérifier). Testé avec 1.68.0 (tous les parcours, ordinateur et téléphone).
  Depuis le 04/12/2026 au soir, l’appli Streamlit ne s’ouvre plus (Samsung : page
  Streamlit « l’appli n’existe pas » ; iPhone : rond qui tourne sans fin) alors que le site
  marche en local : panne côté Streamlit (seul le compte qui a créé l’appli peut la
  réparer). Proposé le 06/12/2026 : passer sur Cloudflare Pages sans attendre le domaine.
- Streamlit ne se met pas toujours à jour tout seul après un push : si le propriétaire voit
  encore l’ancienne version, lui faire relancer l’appli (share.streamlit.io → ⋮ à côté de
  l’appli → « Reboot »), puis fermer et rouvrir l’onglet.
- « Mon parcours » (frise chronologique sans logo, de gauche à droite ; de haut en bas sous
  760 px ; texte donné par le propriétaire, au « je ») : « Mes études » — Diplômée en
  hôtellerie-restauration ; « Expérience » — 10 ans de métier en restauration (mots de la
  cuisinière, 21/11/2026) ; naissance de son petit garçon en 2023, puis l’envie de créer
  une entreprise qui lui corresponde : Bo’Cocon. Rien d’autre à inventer (pas de prénom,
  pas de lieu).
- Bas de page : à droite, à la place de la phrase sur le crédit d’impôt (demande de la
  cuisinière), deux liens discrets « CGV · Politique de confidentialité » (`.footer__legal`)
  vers les pages `cgv.html` et `confidentialite.html` (`.legal-page`). Politique de
  confidentialité : texte RGPD donné par la cuisinière le 22/11/2026, mis tel quel
  (7 parties, styles `.legal-page__body h2 / ul / .legal-page__aim`) ; CGV pas encore
  reçues (message « bientôt disponibles »). Bas de page resserré à la demande de
  la cuisinière (22/11/2026) : moins de marges, « Navigation » sur deux colonnes
  (`.footer__list--nav`) ; sur l’accueil, la barre fait 46 px (50 sur téléphone, 62 sous
  380 px de large, sur deux lignes). Une partie des CGV est
  prête chez elle ; l’autre attend les infos de l’hébergeur (Cloudflare, Inc., 101
  Townsend Street, San Francisco, CA 94107, États-Unis, +1 (650) 319-8930).
- Ouverture (intro) : les battants au « B » s’ouvrent (à garder absolument : le propriétaire
  y tient), puis le Pic Saint-Loup et la Vaunage au trait (soleil, 9 villages, « Du Pic
  Saint-Loup » / « à la Vaunage »). Accélérée à sa demande : environ 5,5 s au lieu de 7,2 s.
  Timings dans `css/style.css` (`.intro…`), sécurité JS à 7,5 s.
- Coordonnées : bococon.contact@gmail.com · 07 81 18 86 07 · du Pic Saint-Loup à la
  Vaunage.
