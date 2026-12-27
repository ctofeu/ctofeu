const EXTERNAL_PREFIX_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

export function getNormalizedBase(): string {
  const raw = (import.meta.env.BASE_URL ?? '/').trim();
  if (!raw || raw === '/') {
    return '/';
  }
  const withLeadingSlash = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

export function isPortfolioSubpath(): boolean {
  return getNormalizedBase().toLowerCase() === '/portfolio';
}

export function withBase(path: string): string {
  if (!path || EXTERNAL_PREFIX_RE.test(path)) {
    return path;
  }
  const base = getNormalizedBase();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (base === '/') {
    return normalizedPath;
  }
  if (normalizedPath === '/') {
    return `${base}/`;
  }
  return `${base}${normalizedPath}`;
}

export interface SiteRoutes {
  home: string;
  portfolio: string;
  impressum: string;
}

export function getRoutes(): SiteRoutes {
  return {
    home: withBase('/'),
    portfolio: isPortfolioSubpath() ? withBase('/') : withBase('/portfolio/'),
    impressum: withBase('/impressum/'),
  };
}
