import type { ThemeColors, ThemeName } from "./types";

export interface Theme {
  label: string;
  colors: ThemeColors;
  /** Familles Fontsource (chargées via astro.config.ts). */
  fonts: {
    heading: { name: string; weights: [number, ...number[]] };
    body: { name: string; weights: [number, ...number[]] };
  };
  fallbackHeading: string[];
  fallbackBody: string[];
  /** Variables CSS spécifiques au thème. */
  vars: Record<string, string>;
}

export const themes: Record<ThemeName, Theme> = {
  bistrot: {
    label: "Bistrot : chaleureux, serif",
    colors: { primary: "#6b1f2e", secondary: "#b8924a", background: "#f8f2e7", text: "#231a16" },
    fonts: {
      heading: { name: "Playfair Display", weights: [600, 700] },
      body: { name: "Lato", weights: [400, 700] },
    },
    fallbackHeading: ["Georgia", "serif"],
    fallbackBody: ["system-ui", "sans-serif"],
    vars: {
      "--radius": "4px",
      "--heading-weight": "700",
      "--heading-transform": "none",
      "--heading-tracking": "0",
      "--btn-radius": "2px",
      "--dish-weight": "600",
      "--btn-transform": "uppercase",
      "--btn-tracking": "0.12em",
    },
  },
  moderne: {
    label: "Moderne : épuré, sans-serif",
    colors: { primary: "#17463c", secondary: "#b89b5e", background: "#fbfaf6", text: "#14181c" },
    fonts: {
      heading: { name: "Inter", weights: [600, 700] },
      body: { name: "Inter", weights: [400, 600] },
    },
    fallbackHeading: ["system-ui", "sans-serif"],
    fallbackBody: ["system-ui", "sans-serif"],
    vars: {
      "--radius": "12px",
      "--heading-weight": "700",
      "--heading-transform": "none",
      "--heading-tracking": "-0.02em",
      "--btn-radius": "999px",
      "--dish-weight": "600",
      "--btn-transform": "none",
      "--btn-tracking": "0",
    },
  },
  street: {
    label: "Street : coloré, bold",
    colors: { primary: "#c8102e", secondary: "#f6c400", background: "#fff3d6", text: "#121212" },
    fonts: {
      heading: { name: "Archivo Black", weights: [400] },
      body: { name: "Work Sans", weights: [400, 600] },
    },
    fallbackHeading: ["Impact", "sans-serif"],
    fallbackBody: ["system-ui", "sans-serif"],
    vars: {
      "--radius": "0px",
      "--heading-weight": "400",
      "--heading-transform": "uppercase",
      "--heading-tracking": "0.01em",
      "--btn-radius": "0px",
      "--dish-weight": "400",
      "--btn-transform": "uppercase",
      "--btn-tracking": "0.05em",
    },
  },
};
