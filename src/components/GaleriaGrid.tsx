'use client';

import { useEffect, useState } from 'react';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GaleriaItem } from '@/types/strapi';
import VideoPlayer from '@/components/VideoPlayer';

const CATEGORIAS = [
  { id: 'todas', label: 'TODAS' },
  { id: 'entrenamientos', label: 'ENTRENAMIENTOS' },
  { id: 'competencias', label: 'COMPETENCIAS' },
  { id: 'actividades', label: 'ACTIVIDADES ESPECIALES' },
  { id: 'premiaciones', label: 'PREMIACIONES' },
];

const FALLBACK_GALLERY_IMGS = [
  'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=80',
];

function getYoutubeThumbnail(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : null;
}

export default function GaleriaGrid({ items }: { items: GaleriaItem[] }) {
  const [categoriaActiva, setCategoriaActiva] = useState('todas');
  const [indiceModal, setIndiceModal] = useState<number | null>(null);

  const itemsFiltrados =
    categoriaActiva === 'todas'
      ? items
      : items.filter((item) => item.categoria === categoriaActiva);

  const irAnterior = () => {
    setIndiceModal((prev) =>
      prev === null ? null : (prev - 1 + itemsFiltrados.length) % itemsFiltrados.length
    );
  };

  const irSiguiente = () => {
    setIndiceModal((prev) =>
      prev === null ? null : (prev + 1) % itemsFiltrados.length
    );
  };

  useEffect(() => {
    if (indiceModal === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') irAnterior();
      if (e.key === 'ArrowRight') irSiguiente();
      if (e.key === 'Escape') setIndiceModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [indiceModal, itemsFiltrados.length]);

  const resolverMedia = (item: GaleriaItem, idx: number) => {
    const archivoUrl = item.archivo?.url ? getStrapiMediaUrl(item.archivo, '') : '';
    const esArchivoVideo =
      Boolean(item.archivo?.mime?.startsWith('video/')) ||
      /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(archivoUrl);

    const videoSource = item.videoUrl?.trim() || (esArchivoVideo ? archivoUrl : '');
    const ytThumb = getYoutubeThumbnail(item.videoUrl);
    const fallback = ytThumb || FALLBACK_GALLERY_IMGS[idx % FALLBACK_GALLERY_IMGS.length];
    const thumbUrl = esArchivoVideo ? fallback : getStrapiMediaUrl(item.archivo, fallback);

    return {
      thumbUrl,
      videoSource,
      esArchivoVideo,
      archivoUrl,
    };
  };

  const itemModal = indiceModal !== null ? itemsFiltrados[indiceModal] : null;
  const modalMedia =
    itemModal && indiceModal !== null ? resolverMedia(itemModal, indiceModal) : null;

  return (
    <>
      <div className="flex flex-wrap gap-[10px] mb-[38px]">
        {CATEGORIAS.map((cat) => {
          const activa = categoriaActiva === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategoriaActiva(cat.id);
                setIndiceModal(null);
              }}
              className={`px-[18px] py-[11px] rounded-[7px] text-[11px] font-black tracking-[1.2px] uppercase cursor-pointer transition-colors ${
                activa
                  ? 'bg-navy text-white'
                  : 'bg-surface text-navy border border-line hover:border-navy'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-3 gap-[20px]">
        {itemsFiltrados.map((item, idx) => {
          const { thumbUrl, videoSource, esArchivoVideo, archivoUrl } = resolverMedia(item, idx);
          return (
            <article
              key={item.documentId || item.id}
              className="group bg-surface border border-line rounded-[12px] overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setIndiceModal(idx)}
                className="relative w-full p-0 border-0 bg-navy aspect-[4/3] cursor-pointer block overflow-hidden"
              >
                {esArchivoVideo && !item.videoUrl ? (
                  <video
                    src={archivoUrl}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover block"
                  />
                ) : (
                  <img
                    src={thumbUrl}
                    alt={item.titulo}
                    className="w-full h-full object-cover object-top block group-hover:scale-105 transition-transform duration-300"
                  />
                )}

                {videoSource && (
                  <span className="absolute inset-0 bg-navy/35 flex items-center justify-center">
                    <span className="w-[54px] h-[54px] rounded-full bg-red text-white flex items-center justify-center text-[20px] shadow-lg group-hover:scale-110 transition-transform">
                      ▶
                    </span>
                  </span>
                )}
              </button>

              <div className="p-[20px]">
                <div className="flex items-center justify-between gap-[10px] mb-[6px]">
                  <span className="text-red text-[10px] font-black tracking-[1.4px] uppercase">
                    {item.categoria} {videoSource ? '· VIDEO' : ''}
                  </span>
                  {item.fecha && (
                    <span className="text-[11px] text-[#7a869a] font-bold">
                      {new Date(item.fecha).toLocaleDateString('es-CL')}
                    </span>
                  )}
                </div>
                <h2 className="font-display text-[24px] uppercase text-navy leading-[1.08] m-0">
                  {item.titulo}
                </h2>
                {videoSource && (
                  <button
                    type="button"
                    onClick={() => setIndiceModal(idx)}
                    className="mt-[12px] p-0 bg-transparent border-0 text-[11px] font-black text-red uppercase hover:underline cursor-pointer"
                  >
                    REPRODUCIR VIDEO ▶
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {itemModal && modalMedia && indiceModal !== null && (
        <div
          onClick={() => setIndiceModal(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-[16px] sm:p-[24px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[960px] w-full bg-navy rounded-[12px] overflow-hidden shadow-2xl"
          >
            <div className="relative bg-black flex items-center justify-center">
              {modalMedia.videoSource ? (
                <VideoPlayer url={modalMedia.videoSource} titulo={itemModal.titulo} />
              ) : (
                <img
                  src={modalMedia.thumbUrl}
                  alt={itemModal.titulo}
                  className="w-full max-h-[78vh] object-contain block select-none"
                />
              )}

              {itemsFiltrados.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={irAnterior}
                    aria-label="Anterior"
                    className="absolute left-[12px] top-1/2 -translate-y-1/2 z-10 w-[42px] h-[42px] rounded-full bg-navy/85 hover:bg-red text-white border border-white/20 flex items-center justify-center text-[20px] font-black cursor-pointer transition-colors"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={irSiguiente}
                    aria-label="Siguiente"
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 z-10 w-[42px] h-[42px] rounded-full bg-navy/85 hover:bg-red text-white border border-white/20 flex items-center justify-center text-[20px] font-black cursor-pointer transition-colors"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            <div className="p-[18px] flex items-center justify-between gap-[16px] text-white">
              <div>
                <span className="text-[#ff6267] text-[10px] font-black uppercase tracking-[1.2px] block">
                  {itemModal.categoria} · {indiceModal + 1} / {itemsFiltrados.length}
                </span>
                <span className="font-display text-[22px] uppercase">{itemModal.titulo}</span>
              </div>
              <button
                type="button"
                onClick={() => setIndiceModal(null)}
                className="bg-red text-white border-0 rounded-[6px] px-[14px] py-[8px] text-[11px] font-black uppercase cursor-pointer shrink-0"
              >
                CERRAR ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}