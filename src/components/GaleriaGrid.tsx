'use client';

import { useEffect, useMemo, useState } from 'react';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GaleriaItem, StrapiMedia } from '@/types/strapi';
import VideoPlayer from '@/components/VideoPlayer';

const CATEGORIAS = [
  { id: 'todas', label: 'TODAS' },
  { id: 'entrenamientos', label: 'ENTRENAMIENTOS' },
  { id: 'competencias', label: 'COMPETENCIAS' },
  { id: 'actividades', label: 'ACTIVIDADES ESPECIALES' },
  { id: 'premiaciones', label: 'PREMIACIONES' },
  { id: 'giras', label: 'GIRAS' },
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
  const [sedeActiva, setSedeActiva] = useState('todas');
  const [programaActivo, setProgramaActivo] = useState('todos');
  const [indiceModal, setIndiceModal] = useState<number | null>(null);

  const sedesDisponibles = useMemo(() => {
    const nombres = new Set<string>();
    items.forEach((item) => {
      if (item.sede?.nombre) nombres.add(item.sede.nombre);
    });
    return Array.from(nombres).sort();
  }, [items]);

  const programasDisponibles = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((item) => {
      if (item.programa?.titulo) {
        const key = item.programa.slug || item.programa.titulo;
        const label =
          item.programa.etiquetaNumero?.split('/')[1]?.trim() ||
          item.programa.titulo.replace(/\n/g, ' ');
        map.set(key, label);
      }
    });
    return Array.from(map.entries());
  }, [items]);

  const itemsFiltrados = useMemo(() => {
    return items.filter((item) => {
      const okCat = categoriaActiva === 'todas' || item.categoria === categoriaActiva;
      const okSede = sedeActiva === 'todas' || item.sede?.nombre === sedeActiva;
      const progKey = item.programa?.slug || item.programa?.titulo;
      const okProg = programaActivo === 'todos' || progKey === programaActivo;
      return okCat && okSede && okProg;
    });
  }, [items, categoriaActiva, sedeActiva, programaActivo]);

  // Expande cada GaleriaItem para mostrar todas las fotos cuando archivo es múltiple
  const tarjetasFiltradas = useMemo(() => {
    return itemsFiltrados.flatMap((item) => {
      const archivos = Array.isArray(item.archivo)
        ? item.archivo.length > 0
          ? item.archivo
          : [undefined]
        : [item.archivo];

      return archivos.map((media, mediaIdx) => ({
        key: `${item.documentId || item.id}-${media?.id ?? mediaIdx}`,
        item,
        media,
      }));
    });
  }, [itemsFiltrados]);

  const irAnterior = () => {
    setIndiceModal((prev) =>
      prev === null ? null : (prev - 1 + tarjetasFiltradas.length) % tarjetasFiltradas.length
    );
  };

  const irSiguiente = () => {
    setIndiceModal((prev) =>
      prev === null ? null : (prev + 1) % tarjetasFiltradas.length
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
  }, [indiceModal, tarjetasFiltradas.length]);

  const resolverMedia = (item: GaleriaItem, media: StrapiMedia | undefined, idx: number) => {
    const archivoUrl = media?.url ? getStrapiMediaUrl(media, '') : '';
    const esArchivoVideo =
      Boolean(media?.mime?.startsWith('video/')) ||
      /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(archivoUrl);

    const videoSource = item.videoUrl?.trim() || (esArchivoVideo ? archivoUrl : '');
    const ytThumb = getYoutubeThumbnail(item.videoUrl);
    const fallback = ytThumb || FALLBACK_GALLERY_IMGS[idx % FALLBACK_GALLERY_IMGS.length];
    const thumbUrl = esArchivoVideo ? fallback : getStrapiMediaUrl(media, fallback);

    return { thumbUrl, videoSource, esArchivoVideo, archivoUrl };
  };

  const tarjetaModal = indiceModal !== null ? tarjetasFiltradas[indiceModal] : null;
  const itemModal = tarjetaModal?.item ?? null;
  const modalMedia =
    tarjetaModal && indiceModal !== null
      ? resolverMedia(tarjetaModal.item, tarjetaModal.media, indiceModal)
      : null;

  return (
    <>
      {/* Filtros principales por categoría */}
      <div className="flex flex-wrap gap-[10px] mb-[18px]">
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

      {/* Filtros secundarios por Sede y Programa */}
      {(sedesDisponibles.length > 0 || programasDisponibles.length > 0) && (
        <div className="flex flex-wrap items-center gap-[12px] mb-[36px] pt-[14px] border-t border-line">
          <span className="text-[11px] font-black uppercase tracking-[1.2px] text-[#7a869a]">
            FILTRAR POR:
          </span>

          {sedesDisponibles.length > 0 && (
            <select
              value={sedeActiva}
              onChange={(e) => {
                setSedeActiva(e.target.value);
                setIndiceModal(null);
              }}
              aria-label="Filtrar por sede"
              className="px-[14px] py-[10px] rounded-[7px] text-[12px] font-bold text-navy bg-surface border border-line cursor-pointer"
            >
              <option value="todas">Todas las sedes</option>
              {sedesDisponibles.map((sede) => (
                <option key={sede} value={sede}>
                  {sede}
                </option>
              ))}
            </select>
          )}

          {programasDisponibles.length > 0 && (
            <select
              value={programaActivo}
              onChange={(e) => {
                setProgramaActivo(e.target.value);
                setIndiceModal(null);
              }}
              aria-label="Filtrar por programa"
              className="px-[14px] py-[10px] rounded-[7px] text-[12px] font-bold text-navy bg-surface border border-line cursor-pointer"
            >
              <option value="todos">Todos los programas</option>
              {programasDisponibles.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          )}

          {(categoriaActiva !== 'todas' ||
            sedeActiva !== 'todas' ||
            programaActivo !== 'todos') && (
            <button
              type="button"
              onClick={() => {
                setCategoriaActiva('todas');
                setSedeActiva('todas');
                setProgramaActivo('todos');
                setIndiceModal(null);
              }}
              className="text-[11px] font-black uppercase text-red bg-transparent border-0 cursor-pointer hover:underline"
            >
              LIMPIAR FILTROS ✕
            </button>
          )}
        </div>
      )}

      {/* Grilla de resultados */}
      {tarjetasFiltradas.length === 0 ? (
        <div className="bg-surface border border-line rounded-[12px] p-[40px] text-center">
          <p className="text-[#5e6a7e] text-[15px] m-0">
            No hay fotos o videos publicados con esta combinación de filtros.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-3 gap-[20px]">
          {tarjetasFiltradas.map(({ key, item, media }, idx) => {
            const { thumbUrl, videoSource, esArchivoVideo, archivoUrl } = resolverMedia(
              item,
              media,
              idx
            );
            return (
              <article
                key={key}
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
                  <div className="flex flex-wrap items-center gap-[6px] mb-[8px]">
                    <span className="text-red text-[10px] font-black tracking-[1.4px] uppercase">
                      {item.categoria} {videoSource ? '· VIDEO' : ''}
                    </span>
                    {item.sede?.nombre && (
                      <span className="bg-navy/10 text-navy text-[10px] font-extrabold px-[8px] py-[2px] rounded-[4px] uppercase">
                        {item.sede.nombre}
                      </span>
                    )}
                    {item.programa?.etiquetaNumero && (
                      <span className="bg-red/10 text-red text-[10px] font-extrabold px-[8px] py-[2px] rounded-[4px] uppercase">
                        {item.programa.etiquetaNumero.split('/')[1]?.trim() ||
                          item.programa.etiquetaNumero}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-[24px] uppercase text-navy leading-[1.08] m-0">
                    {item.titulo}
                  </h2>

                  {item.fecha && (
                    <span className="block mt-[8px] text-[11px] text-[#7a869a] font-bold">
                      {new Date(item.fecha).toLocaleDateString('es-CL')}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Visor Modal */}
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

              {tarjetasFiltradas.length > 1 && (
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
                  {itemModal.categoria}
                  {itemModal.sede?.nombre ? ` · SEDE ${itemModal.sede.nombre}` : ''}
                  {` · ${indiceModal + 1} / ${tarjetasFiltradas.length}`}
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