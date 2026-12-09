'use cache';

import { cacheLife, cacheTag} from 'next/cache';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const isDev = process.env.NODE_ENV === 'development';

export async function fetchStrapi<T>(path: string, fallback: T): Promise<T> {
  // En desarrollo refresca cada 1 segundo para ver cambios al instante;
  // en producción cachea por 1 hora (y se limpia al instante con Webhook)
  if (isDev) {
    cacheLife({ revalidate: 1 });
  } else {
    cacheLife({ revalidate: 3600 });
  }

  cacheTag('strapi');

  try {
    const res = await fetch(`${STRAPI_URL}/api${path}`);

    if (!res.ok) {
      return fallback;
    }

    const json = await res.json();
    return (json.data as T) ?? fallback;
  } catch {
    return fallback;
  }
}