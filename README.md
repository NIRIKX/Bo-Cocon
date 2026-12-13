# Bo’Cocon — site internet

Cuisine à domicile post-partum & familiale.

Site statique à plusieurs pages (HTML / CSS / JavaScript) : il suffit d’ouvrir `index.html`
dans un navigateur ou de publier les fichiers du site tels quels.

## Structure

```
index.html            Accueil (ouverture animée, puis un seul écran : titre, texte, « B »)
concept.html          Le concept, Mon parcours, Le déroulé, Mes engagements
formules.html         Les bocaux, l’option bocaux, le crédit d’impôt
reserver.html         Demande de réservation
offrir.html           Carte cadeau
contact.html          Contact
mentions-legales.html Mentions légales (texte de la cuisinière)
cgv.html              Conditions générales de vente (texte de la cuisinière)
confidentialite.html  Politique de confidentialité (texte de la cuisinière)
carte-cadeau.html     Page privée de Bo’Cocon pour préparer la carte cadeau (avec un code)
pages/                Contenu de chaque page + _gabarit.html (en-tête, menu, pied de page communs)
outils/generer_pages.py  Fabrique les pages de la racine à partir de pages/
css/style.css         Styles : palette, typographies, animations, responsive
js/main.js            Intro, en-tête, menu mobile, formulaires, apparitions au défilement
assets/               Logo d’origine détouré (fond transparent)
  logo-bococon.png    Logo ovale complet
  logo-wordmark.png   « Bo’Cocon » seul (en-tête, pied de page, intro)
  monogramme-b.png    Monogramme « B » dans son arche
  b-seul.png          « B » seul (décor)
  favicon.png         Icône d’onglet
outils/construire.sh  Prépare le dossier dist/ (seulement les fichiers du site) pour Cloudflare
wrangler.jsonc        Réglages du site sur Cloudflare
```

## Le site en ligne (Cloudflare)

Adresse : **https://bococon.fr** (et www.bococon.fr). Adresse de secours, gratuite :
https://bo-cocon.bococon-contact.workers.dev.

- Le site est publié par **Cloudflare** (compte bococon.contact@gmail.com, projet « bo-cocon »
  dans Workers & Pages), relié à ce dépôt GitHub.
- Chaque modification poussée sur la branche `claude/great-cray-oy302g` est mise en ligne
  toute seule en une ou deux minutes : Cloudflare lance `sh outils/construire.sh` (qui ne
  garde que les fichiers du site dans `dist/`), puis `npx wrangler deploy` (réglages dans
  `wrangler.jsonc`).
- Le domaine **bococon.fr** est acheté chez **OVHcloud** (payé jusqu’en décembre 2029) ;
  ses serveurs DNS sont ceux de Cloudflare.

Les modifications du site se font dans `pages/`, `css/` et `js/`, puis
`python3 outils/generer_pages.py` refabrique les pages de la racine.

Pour regarder le site sur son ordinateur : ouvrir `index.html`, ou lancer
`python3 -m http.server` dans le dossier puis aller sur http://localhost:8000.

## Feuille de route

1. **Construction** : fait sur la branche `claude/great-cray-oy302g`, déjà en ligne sur
   bococon.fr.
2. **Quand le site est fini** : tout regrouper sur `main` et en faire la branche publiée.
3. **Reste à recevoir** : les CGV et les infos des mentions légales.

## Intro d’ouverture

À l’ouverture du site, deux battants portant l’arche « B » s’écartent de chaque côté, puis deux
dessins au trait se tracent, séparés : la silhouette du Pic Saint-Loup (« Du Pic Saint-Loup »), puis
le contour du territoire de la Vaunage (« à la Vaunage » — contour réel des 9 communes : Boissières,
Calvisson, Caveirac, Clarensac, Congénies, Langlade, Nages-et-Solorgues, Saint-Côme-et-Maruéjols,
Saint-Dionisy). Un soleil se lève derrière le Pic et les 9 villages s’allument un à un dans la
Vaunage, avant l’arrivée sur la page d’accueil (environ 5,5 s).
Il n’y a pas de bouton « Passer » : un clic (ou un toucher) n’importe où, la molette ou la touche Échap permettent de la passer. L’intro n’est pas rejouée
lorsque l’on revient sur l’accueil depuis une autre page du site.

## Les pages

- Accueil : un seul écran, sans rien à faire défiler — le titre « Un cocon de douceur,
  jusque dans l’assiette », le texte, les boutons et le « B ». Le reste est dans les onglets.
- Le concept : le concept, Mon parcours, Le déroulé « Comment ça se passe ? » (fond taupe
  clair), Mes engagements (la charte de la cuisinière, en 4 cartes).
- Formules : les 5 bocaux, l’option bocaux, le bandeau crédit d’impôt.
- Réserver, Offrir, Contact : chacun sa page.
- Mentions légales, CGV et politique de confidentialité : liens discrets en bas de chaque page.
- Logo « Services à la personne » (obligatoire) : en petit, en bas de chaque page, sur
  l’accueil à côté du « 50 % » et dans « Mes engagements ».

Menu du haut et pied de page : Accueil, Le concept, Formules, Réserver, Offrir, Contact.
Le menu a aussi des sous-parties : Mon parcours, Le déroulé et Mes engagements sous Le concept, L’option
bocaux et Le crédit d’impôt sous Formules. Sur téléphone, elles sont écrites sous le titre ;
sur ordinateur, elles apparaissent au passage de la souris.

## Formules

Trois formules en haut, de la moins chère à la plus chère (Première lueur, Semaine allégée,
Cocon mois d’or), puis
« + Pour compléter votre formule » : Douces énergies et Les courses, qui ne se prennent
qu’en plus d’une formule. Chaque bocal se retourne pour montrer ce qu’il contient, avec un
bouton « Réserver ».

Sous les bocaux, l’encadré « L’option bocaux » (la consigne) explique comment marchent les
contenants en verre prêtés par la cuisinière : inclus dans Semaine allégée et Cocon mois
d’or, 15 € par prestation avec Première lueur, caution de 80 €. Le dos de ces trois bocaux
a un lien qui y mène.

## Réserver

La section « Réserver » permet de demander une réservation : formule, compléments,
nom, téléphone, commune, date souhaitée et message facultatif. Un récapitulatif en forme
d’arche se met à jour en direct (prix de départ et prix après crédit d’impôt). Le bouton
« C’est pour offrir » emmène à la section Offrir avec les mêmes choix.

## Offrir (carte cadeau)

La section « Offrir » permet de composer une carte cadeau : formule, compléments, prénom de
la personne, le sien et un petit mot. La carte s’affiche en direct, puis le bouton
« Commander la carte cadeau » ouvre la messagerie avec la demande déjà écrite, envoyée à
bococon.contact@gmail.com. Il n’y a pas de paiement en ligne : Bo’Cocon recontacte la
personne pour finaliser.

Chaque demande reçoit un numéro de carte de 6 chiffres (par exemple 482917), écrit dans l’e-mail.
En bas de l’e-mail, un lien réservé à Bo’Cocon ouvre la page `carte-cadeau.html` (protégée
par un petit code, non écrit ici) avec la commande déjà remplie : une fois le paiement reçu,
on vérifie, puis on envoie la carte en image (WhatsApp, e-mail…) ou on la télécharge.

## Palette

| Rôle            | Couleur   |
|-----------------|-----------|
| Crème (fond)    | `#fef9f0` |
| Lin             | `#ede8e2` |
| Taupe           | `#c6b6a9` |
| Caramel         | `#be9a80` |
| Brun            | `#744537` |
| Expresso        | `#512814` |
| Texte           | `#63584d` |

Typographies : Cormorant Garamond (titres) et Jost (textes), rangées dans le site (`assets/fonts/`, licence libre SIL OFL) : aucune visite ne passe par Google.

## Coordonnées affichées

bococon.contact@gmail.com · 07 81 18 86 07 · du Pic Saint-Loup à la Vaunage
(dans `index.html`, sections Contact et pied de page).
