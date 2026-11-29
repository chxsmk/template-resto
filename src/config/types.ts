/**
 * Types de la configuration. Ne pas modifier par client :
 * tout se règle dans `site.ts`.
 */

export type ThemeName = "bistrot" | "moderne" | "street";

export const DAYS = [
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
  "dimanche",
] as const;
export type Day = (typeof DAYS)[number];

/** Créneau d'ouverture, "HH:MM". Si `close` <= `open` (ex. 19:00 → 01:00), la fermeture a lieu le lendemain. */
export interface TimeSlot {
  open: string;
  close: string;
}
/** `"closed"` (ou jour absent) = fermé. Sinon un ou plusieurs créneaux. */
export type DayHours = "closed" | TimeSlot[];

export type Tag = "vegetarien" | "epice";

export interface MenuItem {
  name: string;
  description?: string;
  /** Prix numérique en euros, affiché au format fr-FR ("9,50 €"). */
  price?: number;
  /** Prix texte ("selon arrivage", "12 € / 18 €"). S'il est présent, il remplace l'affichage du prix numérique. */
  priceText?: string;
  tags?: Tag[];
}
export interface MenuCategory {
  name: string;
  description?: string;
  items: MenuItem[];
}

/** `src` est relatif à `src/assets/images/` (ex. "hero.jpg", "galerie/01.jpg"). */
export interface ImageRef {
  src: string;
  alt: string;
}

export interface Closure {
  /** Premier jour de fermeture, "AAAA-MM-JJ". */
  from: string;
  /** Dernier jour de fermeture inclus, "AAAA-MM-JJ". */
  to: string;
  /** Message du bandeau. */
  message: string;
  /** Optionnel : date à partir de laquelle le bandeau s'affiche (par défaut `from`). */
  showFrom?: string;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface LegalInfo {
  companyName: string;
  legalForm?: string; // "SARL", "SAS", "EI"…
  capital?: string; // "10 000 €"
  siret: string;
  vatNumber?: string;
  /** Adresse du siège si différente de celle du restaurant. */
  headOffice?: string;
  /** Directeur de la publication. */
  publisher: string;
  /** Hébergeur. Par défaut : Cloudflare. */
  hosting?: { name: string; address: string; website?: string };
}

export interface SiteConfig {
  /** URL publique finale (canonical, Open Graph, sitemap). Ex. "https://le-petit-comptoir.moramade.fr" */
  url: string;
  /** Fuseau pour "Ouvert / Fermé". Défaut : "Europe/Paris". */
  timezone?: string;

  // — Identité
  name: string;
  tagline: string;
  cuisine: string;
  /** Année d'ouverture : affiche le tampon « Depuis 20xx » sur le hero. */
  established?: number;
  /** Section "À propos". Absent → section masquée. */
  about?: { title?: string; text: string; image?: ImageRef };

  // — Apparence
  theme: ThemeName;
  /** Optionnel : sinon couleurs par défaut du thème. Chaque clé peut être surchargée seule. */
  colors?: Partial<ThemeColors>;

  // — Contact
  address?: { street: string; postalCode: string; city: string; country?: string };
  /** Format libre ("01 23 45 67 89" ou "+33 1 23 45 67 89"). */
  phone?: string;
  email?: string;
  geo?: { lat: number; lng: number };
  /** Lien Google Maps (fiche ou itinéraire). Sinon généré depuis `geo` / l'adresse. */
  mapsUrl?: string;
  /** Fourchette de prix pour le SEO ("€", "€€", "€€€"). */
  priceRange?: string;

  // — Horaires
  hours?: Partial<Record<Day, DayHours>>;
  /** Congés / fermetures exceptionnelles (bandeau en haut du site). */
  closures?: Closure[];

  // — Carte
  menu?: MenuCategory[];
  menuNote?: string;

  // — Photos
  images?: {
    logo?: ImageRef;
    hero?: ImageRef;
    gallery?: ImageRef[];
    /** Image de partage Open Graph (sinon dérivée du hero). */
    og?: ImageRef;
  };

  // — Liens (tous optionnels)
  links?: {
    instagram?: string;
    facebook?: string;
    /** Réservation en ligne (TheFork, Zenchef…). */
    reservation?: string;
    delivery?: { label: string; url: string }[];
    /** Lien vers la fiche d'avis Google : affiche "Voir nos avis Google". */
    googleReviews?: string;
    /** PDF de la carte, ex. "/carte.pdf" (fichier à placer dans /public). */
    menuPdf?: string;
  };

  options: {
    /** true : maquette → noindex + bandeau "Maquette réalisée par Chamora". */
    demo: boolean;
    reservationMode: "lien" | "telephone" | "aucun";
  };

  seo?: { title?: string; description?: string };

  /** Mentions légales. Optionnel si `demo: true`. */
  legal?: LegalInfo;
}
