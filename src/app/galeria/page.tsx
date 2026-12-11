'use client';

import { useEffect, useState } from 'react';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { GaleriaItem } from '@/types/strapi';
import { DEFAULT_GALERIA, DEFAULT_GLOBAL_CONFIG } from '@/lib/defaults';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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

export default function GaleriaPage() {
  const [items, setItems] = useState<GaleriaItem[]>(DEFAULT_GALERIA);
  const [categoriaActiva, setCategoriaActiva] = useState('todas');
  const [imagenModal, setImagenModal] = useState<{ url: string; titulo: string } | null>(null);

  useEffect(() => {
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    if (!strapiUrl) return;

    fetch(`${strapiUrl}/api/galeria-items?populate=*&sort=fecha:desc`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.data && Array.isArray(json.data) && json.data.length > 0) {
          setItems(json.data);
        }
      })
      .catch(() => {});
  }, []);

  const itemsFiltrados =
    categoriaActiva === 'todas'
      ? items
      : items.filter((item) => item.categoria === categoriaActiva);

  return (
    <>
      <Navbar config={DEFAULT_GLOBAL_CONFIG} />
      <main className="bg-white min-h-[75vh] py-[64px] min-[651px]:py-[92px]">
        <div className="w-[min(1180px,calc(100%-44px))] mx-auto">
          <div className="max-w-[760px] mb-[36px]">
            <div className="text-red text-[11px] font-black tracking-[2px] uppercase mb-[14px]">
              FAMILIA AZUL EN ACCIÓN
            </div>
            <h1 className="font-display uppercase leading-[0.9] tracking-[0.3px] text-[clamp(42px,6vw,70px)] text-navy m-0 mb-[16px]">
              GALERÍA <span className="text-red">MULTIMEDIA.</span>
            </h1>
            <p className="text-[#5e6a7e] text-[15.5px] leading-[1.8] m-0">
              Revive los mejores momentos de nuestros entrenamientos, torneos nacionales, visitas
              al CDA, giras y ceremonias de premiación.
            </p>
          </div>

          <div className="flex flex-wrap gap-[10px] mb-[38px]">
            {CATEGORIAS.map((cat) => {
              const activa = categoriaActiva === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoriaActiva(cat.id)}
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
              const imgUrl = getStrapiMediaUrl(
                item.archivo,
                FALLBACK_GALLERY_IMGS[idx % FALLBACK_GALLERY_IMGS.length]
              );
              return (
                <article
                  key={item.documentId || item.id}
                  className="group bg-surface border border-line rounded-[12px] overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setImagenModal({ url: imgUrl, titulo: item.titulo })}
                    className="w-full p-0 border-0 bg-transparent cursor-pointer block overflow-hidden"
                  >
                    <img
                      src={imgUrl}
                      alt={item.titulo}
                      className="w-full h-[250px] object-cover block group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                  <div className="p-[20px]">
                    <div className="flex items-center justify-between gap-[10px] mb-[6px]">
                      <span className="text-red text-[10px] font-black tracking-[1.4px] uppercase">
                        {item.categoria}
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
                    {item.videoUrl && (
                      <a
                        href={item.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-[12px] text-[11px] font-black text-red uppercase hover:underline"
                      >
                        VER VIDEO ↗
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {imagenModal && (
          <div
            onClick={() => setImagenModal(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-[20px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-[960px] w-full bg-navy rounded-[12px] overflow-hidden shadow-2xl"
            >
              <img
                src={imagenModal.url}
                alt={imagenModal.titulo}
                className="w-full max-h-[78vh] object-contain bg-black block"
              />
              <div className="p-[18px] flex items-center justify-between gap-[16px] text-white">
                <span className="font-display text-[22px] uppercase">{imagenModal.titulo}</span>
                <button
                  type="button"
                  onClick={() => setImagenModal(null)}
                  className="bg-red text-white border-0 rounded-[6px] px-[14px] py-[8px] text-[11px] font-black uppercase cursor-pointer"
                >
                  CERRAR ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer config={DEFAULT_GLOBAL_CONFIG} />
    </>
  );
}