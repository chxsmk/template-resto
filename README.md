# Template site vitrine restaurant (Chamora)

Template **Astro 100 % statique** pour sites de restaurants. Tout le contenu vient d'**un seul fichier** : [`src/config/site.ts`](src/config/site.ts).
Démo fournie : « Le Petit Comptoir », bistrot parisien fictif.

- Mobile-first, une page avec ancres + page mentions légales
- 3 thèmes (`bistrot`, `moderne`, `street`), polices auto-hébergées
- Images optimisées (AVIF/WebP, lazy-load), galerie en carrousel + lightbox sans dépendance, carte de menu en onglets coulissants
- SEO : title/description, Open Graph, JSON-LD `Restaurant`, sitemap, `robots.txt`
- « Ouvert / Fermé » calculé selon l'heure de Paris (fermetures après minuit gérées)
- Animations discrètes (apparition au défilement, parallaxe du hero, barre de progression) : désactivées automatiquement si le visiteur a demandé moins d'animations
- Lighthouse mesuré sur la démo (thème bistrot) : performance ≥ 99, accessibilité 100, bonnes pratiques 100, et SEO 100 dès que `demo: false` (en mode démo la page est volontairement en noindex)

## Commandes

```bash
npm install        # une fois
npm run dev        # serveur local : http://localhost:4321
npm run build      # vérifie les types puis génère le site dans dist/
npm run preview    # prévisualise le build
```

Prérequis : Node.js ≥ 22.23.4 (un fichier `.nvmrc` est fourni : `nvm use`).

> **Ne pas ouvrir `dist/index.html` en double-cliquant** (adresse `file:///…`) : les fichiers sont référencés depuis la racine du site (`/_astro/…`), donc le CSS, les images et les polices ne se chargent pas. Utiliser `npm run dev` ou `npm run preview` et ouvrir `http://localhost:4321`.

## Créer un nouveau client

1. **Dupliquer le repo** : sur GitHub, ouvrir ce dépôt, cocher *Settings → Template repository* (une seule fois), puis cliquer **Use this template → Create a new repository** (ex. `resto-nom-du-client`, privé).
2. **Cloner** le nouveau repo et lancer `npm install`.
3. **Éditer `src/config/site.ts`** : nom, slogan, adresse, horaires, carte, liens… Chaque bloc absent ou vide fait disparaître la section correspondante.
   - `url` : l'URL finale (ex. `https://nom-du-resto.moramade.fr`).
   - `theme` : `"bistrot"`, `"moderne"` ou `"street"`. `colors` est facultatif et surcharge les couleurs du thème (clé par clé). Vérifier que `primary` contraste bien avec `background` (texte/liens).
   - `options.demo: true` pour une maquette (noindex, pas de sitemap, bandeau « Maquette réalisée par Chamora »). Passer à `false` à la livraison.
   - `options.reservationMode` : `"lien"` (bouton vers `links.reservation`), `"telephone"` (lien `tel:`) ou `"aucun"`.
4. **Remplacer les images** dans `src/assets/images/` (les chemins de `site.ts` sont relatifs à ce dossier). Garder des photos paysage ≥ 2000 px de large pour le hero ; elles sont redimensionnées et converties au build. Toujours renseigner le texte `alt`.
5. **Supprimer les placeholders** inutilisés (`about.jpg`, `galerie/*.jpg`…) et les crédits correspondants ci-dessous.
6. **Facultatif** : `links.menuPdf` (placer le PDF dans `public/`, ex. `public/carte.pdf` → `"/carte.pdf"`), `links.delivery`, `closures`, `images.logo`, `images.og`.
7. `npm run dev` pour vérifier, puis `git push`.

### Détails utiles

| Besoin | Réglage |
| --- | --- |
| Jour fermé | `lundi: "closed"` (ou omettre le jour) |
| Coupure déjeuner/dîner | plusieurs créneaux : `[{open:"12:00",close:"14:30"},{open:"19:00",close:"22:30"}]` |
| Ferme après minuit | `{ open: "19:00", close: "01:00" }` : `close <= open` = lendemain |
| Congés | `closures: [{ from, to, message, showFrom? }]` : bandeau en haut du site + statut « Fermé · réouverture le … » |
| Prix | `price: 9.5` → « 9,50 € » ; `priceText: "selon arrivage"` remplace l'affichage du nombre |
| Tags | `tags: ["vegetarien", "epice"]` |
| Tampon « Depuis… » | `established: 2012` (tampon rotatif sur le hero, écrans larges) ; absent = pas de tampon |
| Mentions légales | `legal: {…}` (facultatif si `demo: true`). Hébergeur pré-rempli : Cloudflare |

> **Fermetures et horaires** : le site est statique, donc « Ouvert / Fermé » et les bandeaux de congés sont évalués dans le navigateur à chaque visite (pas besoin de re-déployer pour qu'ils changent). Sans JavaScript, le tableau complet des horaires reste visible.

> **Mentions légales** : le gabarit est fourni à titre indicatif. Vérifier avec le client que les informations (SIRET, forme juridique, directeur de publication…) sont exactes avant la mise en ligne définitive.

Au build, la console signale les incohérences (ex. `reservationMode: "lien"` sans `links.reservation`, `demo: false` sans `legal`).

## Comportement de la carte et de la galerie

- **La carte** s'affiche en onglets coulissants (un par catégorie). La hauteur est celle de la catégorie la plus longue, pour éviter les sauts de page. Sans JavaScript, toutes les catégories s'affichent à la suite.
- **La galerie** est un carrousel (balayage tactile, flèches, clavier) ; un clic ouvre la photo en grand. Le texte `alt` sert aussi de légende au survol.
- **Réservation** : le bouton principal suit `reservationMode` ; le bouton d'appel flottant n'apparaît sur mobile que si `phone` est renseigné.

## Déploiement sur Cloudflare (depuis GitHub)

Le projet est configuré pour **Workers Static Assets** (`wrangler.jsonc`, dossier servi : `dist/`).

1. Dans `wrangler.jsonc`, remplacer `"name"` par le nom du projet client (ex. `"resto-nom-du-client"`), puis commit/push.
2. Cloudflare Dashboard → **Workers & Pages → Create → Import a repository** (ou *Connect to Git*).
3. Autoriser l'application GitHub de Cloudflare et choisir le repo du client.
4. Paramètres de build :
   - **Build command** : `npm run build`
   - **Deploy command** : `npx wrangler deploy` (valeur par défaut)
   - **Root directory** : `/`
   - Variable d'environnement conseillée : `NODE_VERSION` = `22` (ou plus)
5. **Save and Deploy**. Chaque `git push` sur `main` redéploie automatiquement ; les autres branches génèrent des préversions.
6. Le site est disponible sur `https://<nom>.<compte>.workers.dev`.

<details>
<summary>Alternative : Cloudflare Pages</summary>

*Workers & Pages → Create → Pages → Connect to Git*, build command `npm run build`, output directory `dist`. Le fichier `wrangler.jsonc` n'est alors pas nécessaire.
</details>

## Brancher un sous-domaine `nom-du-resto.moramade.fr`

Prérequis : la zone DNS `moramade.fr` est gérée par Cloudflare (nameservers Cloudflare).

1. Cloudflare → **Workers & Pages →** projet du client → **Settings → Domains & Routes → Add → Custom domain**.
2. Saisir `nom-du-resto.moramade.fr` et valider : Cloudflare crée l'enregistrement DNS et le certificat HTTPS automatiquement (quelques minutes).
3. Mettre à jour `url` dans `src/config/site.ts` avec `https://nom-du-resto.moramade.fr`, puis pousser. L'URL sert au canonical, à Open Graph, au JSON-LD et au sitemap.

Si le DNS de `moramade.fr` est chez un autre hébergeur : ajouter un enregistrement `CNAME nom-du-resto → <projet>.<compte>.workers.dev` (ou `<projet>.pages.dev` pour Pages), puis déclarer le domaine dans Cloudflare comme ci-dessus.

Quand le client prend son propre domaine : *Add → Custom domain* avec ce domaine, puis mettre à jour `url`.

## Structure

```
src/config/site.ts    ← à modifier par client
src/config/types.ts   types de la config
src/config/themes.ts  thèmes (polices, couleurs par défaut, formes)
src/assets/images/    photos (optimisées au build)
src/components/       sections du site
src/lib/              horaires, formats, helpers
src/pages/            index, mentions-legales, robots.txt
src/styles/global.css styles (variables CSS)
```

Ajouter un thème : compléter `src/config/types.ts` (`ThemeName`) et `src/config/themes.ts` (polices Fontsource, couleurs, variables).

## Crédits photos (démo)

Photos placeholder libres de droits issues d'[Unsplash](https://unsplash.com) (licence Unsplash, usage commercial autorisé), identifiants Unsplash :

`1517248135467-4c7edcad34c4` (hero), `1424847651672-bf20a4b0982b` (à propos), `1414235077428-338989a2e8c0`, `1555396273-367ea4eb4db5`, `1504674900247-0877df9cc836`, `1559339352-11d035aa65de`, `1476224203421-9ac39bcb3327`, `1540189549336-e6e99c3679fe` (galerie).

Les noms des photographes ne sont pas enregistrés dans le repo : à compléter si besoin via les pages Unsplash correspondantes. Le hero est une salle de restaurant sombre et contemporaine : il ne colle pas forcément à un « bistrot parisien », pensez à le remplacer dès le premier échange avec le client. **Ces photos ne sont à utiliser que pour les maquettes** : les remplacer par les vraies photos du restaurant à la livraison.
