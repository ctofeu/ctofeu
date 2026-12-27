import { defineConfig } from 'astro/config';

function normalizeSite(rawSite) {
  const value = (rawSite ?? '').trim();
  if (!value) {
    return 'https://ctof.eu';
  }
  return value.replace(/\/+$/, '');
}

function normalizeBase(rawBase) {
  const value = (rawBase ?? '').trim();
  if (!value || value === '/') {
    return '/';
  }
  const withLeadingSlash = value.startsWith('/') ? value : `/${value}`;
  return withLeadingSlash.replace(/\/+$/, '') || '/';
}

const site = normalizeSite(process.env.SITE_URL);
const base = normalizeBase(process.env.BASE_PATH);

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    format: 'directory',
  },
});
