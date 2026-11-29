import type { SiteConfig } from "./types";

/**
 * ============================================================
 *  CONFIGURATION DU SITE : LE SEUL FICHIER À MODIFIER PAR CLIENT
 * ============================================================
 * Règle : si une information est absente (ou vide), la section
 * correspondante n'est pas affichée.
 * Images : chemins relatifs à src/assets/images/.
 */
export const site: SiteConfig = {
  url: "https://le-petit-comptoir.moramade.fr",
  timezone: "Europe/Paris",

  // ——— Identité
  name: "Le Petit Comptoir",
  tagline: "Cuisine de bistrot, faite maison, au coin de la rue",
  cuisine: "Bistrot parisien",
  established: 2012, // facultatif : tampon « Depuis 2012 » sur le hero
  about: {
    title: "Notre histoire",
    text:
      "Depuis 2012, Le Petit Comptoir régale le quartier avec une cuisine de bistrot sincère : " +
      "des produits de saison achetés au marché, des recettes de grand-mère et une ardoise qui change " +
      "au fil des arrivages.\n\n" +
      "Ici, on prend le temps : un verre de vin nature au zinc, un plat mijoté, un café gourmand. " +
      "Que vous veniez entre amis, en famille ou pour un déjeuner entre collègues, la maison vous accueille comme chez vous.",
    image: { src: "about.jpg", alt: "Table dressée avec plusieurs plats de bistrot partagés" },
  },

  // ——— Apparence : "bistrot" | "moderne" | "street"
  theme: "bistrot",
  // Facultatif : sans cette clé, les couleurs du thème sont utilisées.
  // colors: { primary: "#8c2f2f", secondary: "#c9a24a", background: "#fbf6ee", text: "#2b2118" },

  // ——— Contact
  address: { street: "12 rue des Abbesses", postalCode: "75018", city: "Paris", country: "FR" },
  phone: "01 23 45 67 89",
  email: "bonjour@lepetitcomptoir.example",
  geo: { lat: 48.8845, lng: 2.3385 },
  // mapsUrl: "https://maps.app.goo.gl/…",   // sinon généré depuis les coordonnées GPS
  priceRange: "€€",

  // ——— Horaires ("closed" ou jour absent = fermé ; plusieurs créneaux possibles ;
  //     close <= open signifie "après minuit", ex. { open: "19:00", close: "01:00" })
  hours: {
    lundi: "closed",
    mardi: [
      { open: "12:00", close: "14:30" },
      { open: "19:00", close: "22:30" },
    ],
    mercredi: [
      { open: "12:00", close: "14:30" },
      { open: "19:00", close: "22:30" },
    ],
    jeudi: [
      { open: "12:00", close: "14:30" },
      { open: "19:00", close: "22:30" },
    ],
    vendredi: [
      { open: "12:00", close: "14:30" },
      { open: "19:00", close: "01:00" },
    ],
    samedi: [
      { open: "12:00", close: "15:00" },
      { open: "19:00", close: "01:00" },
    ],
    dimanche: [{ open: "12:00", close: "16:00" }],
  },

  // Congés / fermetures exceptionnelles : bandeau affiché pendant la période
  // (à partir de `showFrom` si renseigné) et statut "Fermé" automatique.
  closures: [
    {
      from: "2027-08-02",
      to: "2027-08-16",
      showFrom: "2027-07-15",
      message: "Fermeture annuelle du 2 au 16 août. Réouverture le 17 août, à très bientôt !",
    },
  ],

  // ——— Carte
  menu: [
    {
      name: "Entrées",
      items: [
        { name: "Œuf mayonnaise du Comptoir", description: "Œuf fermier, mayonnaise maison, ciboulette", price: 7, tags: ["vegetarien"] },
        { name: "Soupe à l'oignon gratinée", description: "Bouillon de bœuf, croûtons, comté affiné", price: 9.5 },
        { name: "Poireaux vinaigrette", description: "Poireaux tièdes, vinaigrette à la moutarde à l'ancienne, noisettes", price: 8.5, tags: ["vegetarien"] },
        { name: "Terrine de campagne", description: "Cornichons, pain de campagne toasté", price: 9 },
      ],
    },
    {
      name: "Plats",
      items: [
        { name: "Steak frites", description: "Bavette d'aloyau, sauce au poivre ou béarnaise, frites maison", price: 19.5 },
        { name: "Bœuf bourguignon", description: "Mijoté 6 heures, pommes de terre vapeur", price: 21 },
        { name: "Poisson du marché", description: "Selon la pêche du jour, légumes de saison", priceText: "selon arrivage" },
        { name: "Poulet rôti, jus corsé", description: "Poulet fermier, purée au beurre", price: 16, priceText: "16 € / 24 €" },
        { name: "Tarte fine aux légumes grillés", description: "Pâte feuilletée, chèvre frais, huile d'olive", price: 16, tags: ["vegetarien"] },
        { name: "Andouillette 5A, moutarde", description: "Pommes sautées, salade verte", price: 18.5, tags: ["epice"] },
      ],
    },
    {
      name: "Desserts",
      items: [
        { name: "Mousse au chocolat", description: "Chocolat noir 70 %, fleur de sel", price: 7.5, tags: ["vegetarien"] },
        { name: "Crème brûlée à la vanille", price: 7.5, tags: ["vegetarien"] },
        { name: "Tarte Tatin, crème fraîche", price: 8.5, tags: ["vegetarien"] },
        { name: "Café gourmand", description: "Expresso et trois mini-douceurs", price: 9, tags: ["vegetarien"] },
      ],
    },
    {
      name: "Boissons",
      items: [
        { name: "Verre de vin de la maison", description: "Rouge, blanc ou rosé", price: 5 },
        { name: "Bière artisanale pression", description: "25 cl", price: 4.5 },
        { name: "Cidre brut", description: "Bolée de 25 cl", price: 4 },
        { name: "Café, thé, infusion", price: 2.5 },
      ],
    },
  ],
  menuNote: "Prix nets, service compris. Formule du midi à 19 € du mardi au vendredi. Allergènes sur demande.",

  // ——— Photos (src relatif à src/assets/images/)
  images: {
    hero: { src: "hero.jpg", alt: "Salle du restaurant dressée, tables en bois et fauteuils" },
    gallery: [
      { src: "galerie/01.jpg", alt: "Assiette de poisson dressée sur une table de restaurant" },
      { src: "galerie/02.jpg", alt: "Grande salle lumineuse avec tables en bois et suspensions" },
      { src: "galerie/03.jpg", alt: "Trois plats de viande et de légumes vus du dessus" },
      { src: "galerie/04.jpg", alt: "Terrasse au bord de l'eau au coucher du soleil" },
      { src: "galerie/05.jpg", alt: "Plat gratiné accompagné de salade et de pain" },
      { src: "galerie/06.jpg", alt: "Salade fraîche et jus d'orange sur une table bleue" },
    ],
  },

  // ——— Liens (tous optionnels)
  links: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    reservation: "https://www.thefork.fr/",
    // delivery: [{ label: "Uber Eats", url: "https://www.ubereats.com/…" }, { label: "Deliveroo", url: "https://deliveroo.fr/…" }],
    googleReviews: "https://www.google.com/maps",
    // menuPdf: "/carte.pdf",   // placer le fichier dans /public
  },

  // ——— Options
  options: {
    demo: true, // true : noindex + bandeau "Maquette réalisée par Chamora"
    reservationMode: "lien", // "lien" | "telephone" | "aucun"
  },

  // seo: { title: "…", description: "…" },   // sinon générés automatiquement

  // ——— Mentions légales (facultatif tant que demo: true)
  // legal: {
  //   companyName: "SARL Le Petit Comptoir",
  //   legalForm: "SARL",
  //   capital: "10 000 €",
  //   siret: "000 000 000 00000",
  //   publisher: "Prénom Nom",
  //   headOffice: "12 rue des Abbesses, 75018 Paris",
  // },
};
