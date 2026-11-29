import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/config/site";
import { themes } from "./src/config/themes";

const theme = themes[site.theme];

// Polices du thème choisi, auto-hébergées au build (aucune requête vers Google à l'exécution).
const fonts = [
  {
    provider: fontProviders.fontsource(),
    name: theme.fonts.heading.name,
    cssVariable: "--font-heading",
    weights: theme.fonts.heading.weights,
    styles: ["normal"] as ["normal"],
    subsets: ["latin"] as ["latin"],
    fallbacks: theme.fallbackHeading,
  },
  {
    provider: fontProviders.fontsource(),
    name: theme.fonts.body.name,
    cssVariable: "--font-body",
    weights: theme.fonts.body.weights,
    styles: ["normal"] as ["normal"],
    subsets: ["latin"] as ["latin"],
    fallbacks: theme.fallbackBody,
  },
];

export default defineConfig({
  site: site.url,
  output: "static",
  // Pas de sitemap pour une maquette (noindex).
  integrations: site.options.demo ? [] : [sitemap()],
  fonts,
  build: { inlineStylesheets: "auto" },
});
