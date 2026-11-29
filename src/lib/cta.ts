import type { SiteConfig } from "../config/types";
import { telHref } from "./format";

export interface Cta {
  label: string;
  href: string;
  external: boolean;
}

/** Bouton d'action principal selon `reservationMode` (null = aucun bouton). */
export function getPrimaryCta(site: SiteConfig): Cta | null {
  const mode = site.options.reservationMode;
  if (mode === "lien" && site.links?.reservation) {
    return { label: "Réserver une table", href: site.links.reservation, external: true };
  }
  if (mode === "telephone" && site.phone) {
    return { label: "Appeler", href: telHref(site.phone), external: false };
  }
  return null;
}

/** Avertissements de configuration affichés au build. */
export function configWarnings(site: SiteConfig): string[] {
  const w: string[] = [];
  const { reservationMode } = site.options;
  if (reservationMode === "lien" && !site.links?.reservation) {
    w.push('reservationMode vaut "lien" mais links.reservation est vide : la réservation est masquée.');
  }
  if (reservationMode === "telephone" && !site.phone) {
    w.push('reservationMode vaut "telephone" mais phone est vide : la réservation est masquée.');
  }
  if (!site.options.demo && !site.legal) {
    w.push("demo: false mais `legal` est absent : la page mentions légales contient des champs à compléter.");
  }
  if (!site.options.demo) {
    // Liens de la démo : simples pages d'accueil (ex. https://www.instagram.com/) ou fiche Google générique.
    const entries: [string, string | undefined][] = [
      ["links.instagram", site.links?.instagram],
      ["links.facebook", site.links?.facebook],
      ["links.reservation", site.links?.reservation],
      ["links.googleReviews", site.links?.googleReviews],
      ...(site.links?.delivery ?? []).map((d, i): [string, string] => [`links.delivery[${i}]`, d.url]),
    ];
    for (const [key, value] of entries) {
      if (!value) continue;
      try {
        const u = new URL(value);
        if (u.pathname.replace(/\//g, "") === "" || u.pathname === "/maps") {
          w.push(`${key} (${value}) semble être un lien générique de démo : remplacer par le vrai lien du restaurant (ou supprimer la ligne).`);
        }
      } catch {
        w.push(`${key} n'est pas une URL valide : "${value}".`);
      }
    }
  }
  if (!site.options.demo && site.url.includes("moramade.fr") && site.url.includes("le-petit-comptoir")) {
    w.push("L'URL du site est encore celle de la démo (site.url).");
  }
  return w;
}
