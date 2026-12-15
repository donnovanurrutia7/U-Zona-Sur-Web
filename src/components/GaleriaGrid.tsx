'use client';

import { useEffect, useMemo, useState } from 'react';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GaleriaItem } from '@/types/strapi';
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

function getArchivos(item: GaleriaItem) {
  if (Array.isArray(item.archivo)) {
    return item.archivo.length > 0 ? item.archivo : [undefined];
  }
  return [item.archivo];
}

export default function GaleriaGrid({ items }: { items: GaleriaItem[] }) {
  const [categoriaActiva, setCategoriaActiva] = useState('todas');
  const [sedeActiva, setSedeActiva] = useState('todas');
  const [programaActivo, setProgramaActivo] = useState('todos');
  const [itemModalIdx, setItemModalIdx] = useState<number | null>(null);
  const [fotoModalIdx, setFotoModalIdx] = useState(0);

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

  const itemModal = itemModalIdx !== null ? itemsFiltrados[itemModalIdx] : null;
  const archivosModal = itemModal ? getArchivos(itemModal) : [];
  const totalFotosModal = archivosModal.length;

  const irAnterior = () => {
    if (totalFotosModal <= 1) return;
    setFotoModalIdx((prev) => (prev - 1 + totalFotosModal) % totalFotosModal);
  };

  const irSiguiente = () => {
    if (totalFotosModal <= 1) return;
    setFotoModalIdx((prev) => (prev + 1) % totalFotosModal);
  };

  useEffect(() => {
    if (itemModalIdx === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') irAnterior();
      if (e.key === 'ArrowRight') irSiguiente();
      if (e.key === 'Escape') setItemModalIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [itemModalIdx, totalFotosModal]);

  const resolverMedia = (
    item: GaleriaItem,
    media: ReturnType<typeof getArchivos>[number],
    idx: number
  ) => {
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

  const mediaModalActual = archivosModal[fotoModalIdx] ?? archivosModal[0];
  const modalMedia =
    itemModal && itemModalIdx !== null
      ? resolverMedia(itemModal, mediaModalActual, itemModalIdx)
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
                setItemModalIdx(null);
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
                setItemModalIdx(null);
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
                setItemModalIdx(null);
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
                setItemModalIdx(null);
              }}
              className="text-[11px] font-black uppercase text-red bg-transparent border-0 cursor-pointer hover:underline"
            >
              LIMPIAR FILTROS ✕
            </button>
          )}
        </div>
      )}

      {/* Grilla de resultados */}
      {itemsFiltrados.length === 0 ? (
        <div className="bg-surface border border-line rounded-[12px] p-[40px] text-center">
          <p className="text-[#5e6a7e] text-[15px] m-0">
            No hay fotos o videos publicados con esta combinación de filtros.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-3 gap-[20px]">
          {itemsFiltrados.map((item, idx) => {
            const archivos = getArchivos(item);
            const { thumbUrl, videoSource, esArchivoVideo, archivoUrl } = resolverMedia(
              item,
              archivos[0],
              idx
            );
            return (
              <article
                key={item.documentId || item.id}
                className="group bg-surface border border-line rounded-[12px] overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => {
                    setItemModalIdx(idx);
                    setFotoModalIdx(0);
                  }}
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

                  {archivos.length > 1 && (
                    <span className="absolute top-[12px] right-[12px] bg-navy/85 text-white text-[10px] font-black tracking-[1px] uppercase px-[9px] py-[4px] rounded-[5px]">
                      {archivos.length} FOTOS
                    </span>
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

      {/* Visor Modal (recorre las fotos de la publicación seleccionada) */}
      {itemModal && modalMedia && itemModalIdx !== null && (
        <div
          onClick={() => setItemModalIdx(null)}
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

              {totalFotosModal > 1 && (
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
                  {totalFotosModal > 1 ? ` · ${fotoModalIdx + 1} / ${totalFotosModal}` : ''}
                </span>
                <span className="font-display text-[22px] uppercase">{itemModal.titulo}</span>
              </div>
              <button
                type="button"
                onClick={() => setItemModalIdx(null)}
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