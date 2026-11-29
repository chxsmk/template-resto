import type { MenuItem, SiteConfig } from "../config/types";

const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2 });
const euroDecimals = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

/** 9.5 → "9,50 €" ; 12 → "12 €". */
export function formatPrice(n: number): string {
  return (Number.isInteger(n) ? euro : euroDecimals).format(n);
}

/** Texte de prix à afficher pour un plat (priceText prioritaire). */
export function displayPrice(item: MenuItem): string | undefined {
  if (item.priceText) return item.priceText;
  if (typeof item.price === "number") return formatPrice(item.price);
  return undefined;
}

/** "01 23 45 67 89" → "tel:+33123456789". */
export function telHref(phone: string): string {
  let p = phone.replace(/[^\d+]/g, "");
  if (p.startsWith("00")) p = `+${p.slice(2)}`;
  else if (p.startsWith("0")) p = `+33${p.slice(1)}`;
  return `tel:${p}`;
}

export function mapsDirectionsUrl(site: SiteConfig): string | undefined {
  if (site.mapsUrl) return site.mapsUrl;
  if (site.geo) return `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
  if (site.address) {
    const q = encodeURIComponent(`${site.name}, ${site.address.street}, ${site.address.postalCode} ${site.address.city}`);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }
  return undefined;
}

export function mapsEmbedUrl(site: SiteConfig): string | undefined {
  if (site.geo) return `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=16&output=embed&hl=fr`;
  if (site.address) {
    const q = encodeURIComponent(`${site.address.street}, ${site.address.postalCode} ${site.address.city}`);
    return `https://www.google.com/maps?q=${q}&z=16&output=embed&hl=fr`;
  }
  return undefined;
}

export function oneLineAddress(site: SiteConfig): string | undefined {
  const a = site.address;
  return a ? `${a.street}, ${a.postalCode} ${a.city}` : undefined;
}

/** Texte brut → paragraphes. */
export function paragraphs(text: string): string[] {
  return text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}

/** Noir ou blanc selon la luminance de la couleur de fond (texte lisible sur un bouton). */
export function readableOn(hex: string): string {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((v) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Choisit la couleur de texte (blanc ou quasi-noir) offrant le meilleur contraste.
  const contrastWithWhite = 1.05 / (lum + 0.05);
  const contrastWithBlack = (lum + 0.05) / 0.0556; // #111 ≈ luminance 0.0056
  return contrastWithWhite >= contrastWithBlack ? "#ffffff" : "#111111";
}
