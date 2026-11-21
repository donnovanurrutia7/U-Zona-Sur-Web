'use cache';

import { cacheLife } from 'next/cache';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';

export async function fetchStrapi<T>(path: string, fallback: T): Promise<T> {
  cacheLife({ revalidate: 60 });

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