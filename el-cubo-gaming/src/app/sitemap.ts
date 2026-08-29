import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://elcubogaming.es';

const ROUTES = [
  '',
  '/reservas',
  '/torneos',
  '/recompensas',
  '/precios',
  '/comunidad',
  '/tienda',
  '/contacto',
  '/faq',
  '/login',
  '/registro',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}
