const EXTERNAL_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

export function getNormalizedBase(): string {
  const raw = (import.meta.env.BASE_URL ?? '/').trim();
  if (!raw || raw === '/') return '/';
  const leading = raw.startsWith('/') ? raw : `/${raw}`;
  return leading.replace(/\/+$/, '') || '/';
}

export function isPortfolioSubpath(): boolean {
  return getNormalizedBase().toLowerCase() === '/portfolio';
}

export function withBase(path: string): string {
  if (!path || EXTERNAL_RE.test(path)) return path;
  const base = getNormalizedBase();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (base === '/') return normalized;
  return normalized === '/' ? `${base}/` : `${base}${normalized}`;
}

export function getRoutes() {
  return {
    home: withBase('/'),
    portfolio: isPortfolioSubpath() ? withBase('/') : withBase('/portfolio/'),
    impressum: withBase('/impressum/'),
  };
}
