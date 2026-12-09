import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-revalidate-secret');

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
  }

  revalidateTag('strapi', 'max');
  return NextResponse.json({ revalidated: true, now: Date.now() });
}