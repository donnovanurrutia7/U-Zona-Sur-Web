'use client';

import { useEffect, useState } from 'react';
import { GaleriaItem } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';
import VideoPlayer from '@/components/VideoPlayer';

interface GaleriaProps {
  items?: GaleriaItem[];
}

const FOTOS_GALERIA = [
  {
    src: '/assets/image_02a5ee.jpg',
    titulo: 'Entrenamientos formativos',
    categoria: 'CANCHA',
    videoUrl: '',
  },
  {
    src: '/assets/gira-argentina-escuela.jpeg',
    titulo: 'Gira Internacional Argentina',
    categoria: 'EXPERIENCIAS',
    videoUrl: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Desarrollo técnico individual',
    categoria: 'METODOLOGÍA',
    videoUrl: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Torneos y encuentros',
    categoria: 'COMPETENCIA',
    videoUrl: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Trabajo en equipo',
    categoria: 'VALORES',
    videoUrl: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Preparación física y táctica',
    categoria: 'FORMACIÓN',
    videoUrl: '',
  },
];

function getYoutubeThumbnail(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : null;
}

export default function Galeria({ items }: GaleriaProps) {
  const tarjetasAMostrar =
    items && items.length > 0
      ? items.slice(0, 6).map((item, idx) => {
          const archivos = Array.isArray(item.archivo)
            ? item.archivo.length > 0
              ? item.archivo
              : [undefined]
            : [item.archivo];

          const ytThumb = getYoutubeThumbnail(item.videoUrl);
          const fallback = ytThumb || FOTOS_GALERIA[idx % FOTOS_GALERIA.length].src;

          const fotos = archivos.map((media) => {
            const archivoUrl = media?.url ? getStrapiMediaUrl(media, '') : '';
            const esVideoSubido =
              Boolean(media?.mime?.startsWith('video/')) ||
              /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(archivoUrl);

            return {
              src: esVideoSubido ? fallback : getStrapiMediaUrl(media, fallback),
              videoUrl: item.videoUrl?.trim() || (esVideoSubido ? archivoUrl : ''),
            };
          });

          return {
            titulo: item.titulo,
            categoria: (item.categoria || 'GALERÍA').toUpperCase(),
            fotos,
          };
        })
      : FOTOS_GALERIA.map((f) => ({
          titulo: f.titulo,
          categoria: f.categoria,
          fotos: [{ src: f.src, videoUrl: f.videoUrl }],
        }));

  const [tarjetaActivaIdx, setTarjetaActivaIdx] = useState<number | null>(null);
  const [fotoActivaIdx, setFotoActivaIdx] = useState(0);

  const tarjetaActiva = tarjetaActivaIdx !== null ? tarjetasAMostrar[tarjetaActivaIdx] : null;
  const totalFotosActivas = tarjetaActiva ? tarjetaActiva.fotos.length : 0;
  const fotoActiva = tarjetaActiva ? tarjetaActiva.fotos[fotoActivaIdx] ?? tarjetaActiva.fotos[0] : null;

  const irAnterior = () => {
    if (totalFotosActivas <= 1) return;
    setFotoActivaIdx((prev) => (prev - 1 + totalFotosActivas) % totalFotosActivas);
  };

  const irSiguiente = () => {
    if (totalFotosActivas <= 1) return;
    setFotoActivaIdx((prev) => (prev + 1) % totalFotosActivas);
  };

  useEffect(() => {
    if (tarjetaActivaIdx === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') irAnterior();
      if (e.key === 'ArrowRight') irSiguiente();
      if (e.key === 'Escape') setTarjetaActivaIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tarjetaActivaIdx, totalFotosActivas]);

  return (
    <section id="galeria" className="py-[75px] min-[651px]:py-[105px] bg-white">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
        <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[17px]">
          05 / GALERÍA DE LA ESCUELA
        </div>

        <h2 className="font-display uppercase leading-[0.94] tracking-[0.3px] text-[clamp(44px,6vw,72px)] m-0 mb-[16px] text-navy">
          MOMENTOS QUE <span className="text-red">MARCAN LA CANCHA.</span>
        </h2>

        <p className="text-[#5e6a7e] text-[15px] leading-[1.8] max-w-[640px] mb-[40px]">
          Postales y videos de nuestros entrenamientos, giras deportivas, torneos y actividades junto
          a las familias de Zona Sur.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-3 gap-[18px]">
          {tarjetasAMostrar.map((tarjeta, idx) => {
            const portada = tarjeta.fotos[0];
            return (
              <button
                key={`${tarjeta.titulo}-${idx}`}
                type="button"
                onClick={() => {
                  setTarjetaActivaIdx(idx);
                  setFotoActivaIdx(0);
                }}
                className="group relative h-[260px] rounded-[12px] overflow-hidden bg-navy text-left border-0 p-0 cursor-pointer"
              >
                <img
                  src={portada.src}
                  alt={tarjeta.titulo}
                  className="w-full h-full object-cover object-top block group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent opacity-90" />

                {tarjeta.fotos.length > 1 && (
                  <span className="absolute top-[16px] left-[16px] bg-navy/85 text-white text-[10px] font-black tracking-[1px] uppercase px-[9px] py-[4px] rounded-[5px]">
                    {tarjeta.fotos.length} FOTOS
                  </span>
                )}

                {portada.videoUrl && (
                  <span className="absolute top-[16px] right-[16px] w-[42px] h-[42px] rounded-full bg-red text-white flex items-center justify-center text-[16px] shadow-md group-hover:scale-110 transition-transform">
                    ▶
                  </span>
                )}

                <div className="absolute bottom-[18px] left-[18px] right-[18px]">
                  <span className="inline-block bg-red text-white text-[10px] font-black tracking-[1px] uppercase px-[9px] py-[3px] rounded-[4px] mb-[6px]">
                    {tarjeta.categoria} {portada.videoUrl ? '· VIDEO' : ''}
                  </span>
                  <p className="text-white font-extrabold text-[15px] m-0">{tarjeta.titulo}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {tarjetaActiva && fotoActiva && tarjetaActivaIdx !== null && (
        <div
          onClick={() => setTarjetaActivaIdx(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-[16px] sm:p-[24px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[920px] w-full bg-navy rounded-[12px] overflow-hidden shadow-2xl relative"
          >
            <div className="relative bg-black flex items-center justify-center">
              {fotoActiva.videoUrl ? (
                <VideoPlayer url={fotoActiva.videoUrl} titulo={tarjetaActiva.titulo} />
              ) : (
                <img
                  src={fotoActiva.src}
                  alt={tarjetaActiva.titulo}
                  className="w-full max-h-[75vh] object-contain block select-none"
                />
              )}

              {totalFotosActivas > 1 && (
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
                  {tarjetaActiva.categoria}
                  {totalFotosActivas > 1 ? ` · ${fotoActivaIdx + 1} / ${totalFotosActivas}` : ''}
                </span>
                <strong className="text-[16px]">{tarjetaActiva.titulo}</strong>
              </div>
              <button
                type="button"
                onClick={() => setTarjetaActivaIdx(null)}
                className="bg-red text-white border-0 rounded-[6px] px-[14px] py-[8px] text-[12px] font-black cursor-pointer shrink-0"
              >
                CERRAR ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}