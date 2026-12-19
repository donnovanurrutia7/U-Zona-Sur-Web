import type { MetadataRoute } from 'next';
import { fetchStrapi } from '@/lib/strapi-server';
import { Programa } from '@/types/strapi';
import { DEFAULT_PROGRAMAS } from '@/lib/defaults';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.escuelasudechilezonasur.cl';

  const paginasEstaticas: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/historia`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/proyecto`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cuerpo-tecnico`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/noticias`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/galeria`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/cadetes`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/experiencias`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ];

  const programasData = await fetchStrapi<Programa[]>('/programas?sort=orden:asc', []);
  const programas = programasData.length > 0 ? programasData : DEFAULT_PROGRAMAS;

  const paginasNiveles: MetadataRoute.Sitemap = programas.map((p) => ({
    url: `${baseUrl}/programas/detalle?slug=${encodeURIComponent(
      p.slug || p.documentId || String(p.id)
    )}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...paginasEstaticas, ...paginasNiveles];
}