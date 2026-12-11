'use client';

import { useState } from 'react';
import { GaleriaItem } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface GaleriaProps {
  items?: GaleriaItem[];
}

const FOTOS_GALERIA = [
  {
    src: '/assets/image_02a5ee.jpg',
    titulo: 'Entrenamientos formativos',
    categoria: 'CANCHA',
  },
  {
    src: '/assets/gira-argentina-escuela.jpeg',
    titulo: 'Gira Internacional Argentina',
    categoria: 'EXPERIENCIAS',
  },
  {
    src: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Desarrollo técnico individual',
    categoria: 'METODOLOGÍA',
  },
  {
    src: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Torneos y encuentros',
    categoria: 'COMPETENCIA',
  },
  {
    src: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Trabajo en equipo',
    categoria: 'VALORES',
  },
  {
    src: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1000&q=85',
    titulo: 'Preparación física y táctica',
    categoria: 'FORMACIÓN',
  },
];

export default function Galeria({ items }: GaleriaProps) {
  const fotosAMostrar =
    items && items.length > 0
      ? items.slice(0, 6).map((item, idx) => {
          const media = Array.isArray(item.archivo) ? item.archivo[0] : item.archivo;
          return {
            src: getStrapiMediaUrl(
              media,
              FOTOS_GALERIA[idx % FOTOS_GALERIA.length].src
            ),
            titulo: item.titulo,
            categoria: (item.categoria || 'GALERÍA').toUpperCase(),
          };
        })
      : FOTOS_GALERIA;

  const [fotoActiva, setFotoActiva] = useState<(typeof fotosAMostrar)[0] | null>(null);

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
          Postales de nuestros entrenamientos, giras deportivas, torneos y actividades junto a las
          familias de Zona Sur.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 min-[901px]:grid-cols-3 gap-[18px]">
          {fotosAMostrar.map((foto, idx) => (
            <button
              key={`${foto.titulo}-${idx}`}
              type="button"
              onClick={() => setFotoActiva(foto)}
              className="group relative h-[260px] rounded-[12px] overflow-hidden bg-navy text-left border-0 p-0 cursor-pointer"
            >
              <img
                src={foto.src}
                alt={foto.titulo}
                className="w-full h-full object-cover object-top block group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent opacity-90" />
              <div className="absolute bottom-[18px] left-[18px] right-[18px]">
                <span className="inline-block bg-red text-white text-[10px] font-black tracking-[1px] uppercase px-[9px] py-[3px] rounded-[4px] mb-[6px]">
                  {foto.categoria}
                </span>
                <p className="text-white font-extrabold text-[15px] m-0">{foto.titulo}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {fotoActiva && (
        <div
          onClick={() => setFotoActiva(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-[20px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[900px] w-full bg-navy rounded-[12px] overflow-hidden shadow-2xl"
          >
            <img
              src={fotoActiva.src}
              alt={fotoActiva.titulo}
              className="w-full max-h-[75vh] object-contain bg-black block"
            />
            <div className="p-[18px] flex items-center justify-between text-white">
              <div>
                <span className="text-[#ff6267] text-[10px] font-black uppercase tracking-[1.2px] block">
                  {fotoActiva.categoria}
                </span>
                <strong className="text-[16px]">{fotoActiva.titulo}</strong>
              </div>
              <button
                type="button"
                onClick={() => setFotoActiva(null)}
                className="bg-red text-white border-0 rounded-[6px] px-[14px] py-[8px] text-[12px] font-black cursor-pointer"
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