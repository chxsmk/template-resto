import type { ImageMetadata } from "astro";
import type { ImageRef } from "../config/types";

const modules = import.meta.glob<{ default: ImageMetadata }>("/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
});

/** Résout un chemin relatif à src/assets/images/ vers les métadonnées Astro. Erreur claire si introuvable. */
export function resolveImage(src: string): ImageMetadata {
  const key = `/src/assets/images/${src.replace(/^\/+/, "")}`;
  const mod = modules[key];
  if (!mod) {
    const available = Object.keys(modules).map((k) => k.replace("/src/assets/images/", "")).join(", ");
    throw new Error(
      `[site.ts] Image introuvable : "${src}". Placez le fichier dans src/assets/images/. Fichiers disponibles : ${available || "(aucun)"}`,
    );
  }
  return mod.default;
}

export function resolveRef(ref: ImageRef) {
  return { meta: resolveImage(ref.src), alt: ref.alt };
}
