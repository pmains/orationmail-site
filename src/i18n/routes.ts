export type Lang = "en" | "es";
export type PageKey = "home" | "privacy";

export const routes: Record<Lang, Record<PageKey, string>> = {
  en: {
    home: "/",
    privacy: "/privacy/",
  },
  es: {
    home: "/es/",
    privacy: "/es/privacidad/",
  },
};

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix an app route with Astro's configured base path (for GitHub Pages). */
export function href(path: string): string {
  return `${basePath}${path}` || "/";
}


