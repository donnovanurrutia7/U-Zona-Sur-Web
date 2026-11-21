import { StrapiMedia } from '@/types/strapi';

const PUBLIC_STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export function getStrapiMediaUrl(media?: StrapiMedia | null, fallback = ''): string {
  if (!media?.url) return fallback;
  if (media.url.startsWith('http://') || media.url.startsWith('https://')) {
    return media.url;
  }
  return `${PUBLIC_STRAPI_URL}${media.url}`;
}