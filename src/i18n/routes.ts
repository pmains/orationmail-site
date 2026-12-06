export type Lang = "en" | "es";
export type PageKey = "home" | "beta" | "privacy";

export const routes: Record<Lang, Record<PageKey, string>> = {
  en: {
    home: "/",
    beta: "/beta/",
    privacy: "/privacy/",
  },
  es: {
    home: "/es/",
    beta: "/es/beta/",
    privacy: "/es/privacidad/",
  },
};

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix an app route with Astro's configured base path (for GitHub Pages). */
export function href(path: string): string {
  return `${basePath}${path}` || "/";
}

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "es" : "en";
}

export function pageFromPath(pathname: string): PageKey {
  const path = pathname.replace(/\/$/, "");
  if (path.endsWith("/beta")) return "beta";
  if (path.endsWith("/privacy") || path.endsWith("/privacidad")) return "privacy";
  return "home";
}
