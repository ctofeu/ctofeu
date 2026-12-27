import type { APIRoute } from 'astro';
import { getNormalizedBase } from '../utils/paths';

export const GET: APIRoute = () => {
  const base = getNormalizedBase();
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Allow: /portfolio',
    'Disallow: /impressum',
    'Disallow: /impressum/',
    'Disallow: /portfolio/impressum',
    'Disallow: /portfolio/impressum/',
  ];

  if (base !== '/' && base.toLowerCase() !== '/portfolio') {
    lines.push(`Disallow: ${base}/impressum`);
    lines.push(`Disallow: ${base}/impressum/`);
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
