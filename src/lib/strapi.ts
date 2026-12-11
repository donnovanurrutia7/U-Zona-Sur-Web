import { StrapiMedia } from '@/types/strapi';

const PUBLIC_STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export function getStrapiMediaUrl(media?: StrapiMedia | null, fallback = ''): string {
  if (!media?.url) return fallback;
  if (media.url.startsWith('http://') || media.url.startsWith('https://')) {
    return media.url;
  }
  return `${PUBLIC_STRAPI_URL}${media.url}`;
}

export function protegerNombresPropios(texto: string): string {
  const marcas = [
    'Fútbol Producciones Zona Sur SpA',
    'Escuelas Oficiales Universidad de Chile',
    'Escuelas Oficiales',
    'Universidad de Chile',
    'Azul Azul S.A.',
    'Azul Azul',
    'Centro Deportivo Azul (CDA)',
    'Centro Deportivo Azul',
    'Experience Terrassa',
    'Linderos Park',
    'Estadio Nacional',
    'Tienda Azul',
    'San Bernardo',
    'Familia Azul',
  ];

  return marcas.reduce(
    (acc, marca) => acc.replaceAll(marca, marca.replaceAll(' ', '\u00A0')),
    texto
  );
}