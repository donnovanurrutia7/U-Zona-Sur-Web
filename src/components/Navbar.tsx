'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GlobalConfig } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

interface NavbarProps {
  config: GlobalConfig;
}

const LINKS = [
  { href: '/#nosotros', label: 'NOSOTROS' },
  { href: '/#noticias', label: 'NOTICIAS' },
  { href: '/#programas', label: 'PROGRAMAS' },
  { href: '/#proyeccion', label: 'PROYECCIÓN' },
  { href: '/#sedes', label: 'SEDES' },
  { href: '/cuerpo-tecnico', label: 'CUERPO TÉCNICO' },
  { href: '/cadetes', label: 'CADETES U' },
  { href: '/experiencias', label: 'EXPERIENCIAS' },
  { href: '/galeria', label: 'GALERÍA' },
  { href: '/noticias', label: 'NOTICIAS' },
];

export default function Navbar({ config }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const logoSrc = getStrapiMediaUrl(config.logoHeader, '/assets/logo-header.webp');

  return (
    <header className="h-[72px] min-[651px]:h-[88px] bg-navy flex items-center sticky top-0 z-20 shadow-[0_4px_18px_#061f6222]">
      <div className="w-[min(1180px,calc(100%-44px))] mx-auto flex items-center justify-between gap-[28px]">
        <Link
          href="/"
          aria-label="Escuelas Oficiales Universidad de Chile Zona Sur"
          className="flex items-center w-[190px] min-[651px]:w-[210px] min-[901px]:w-[260px] max-w-[42vw]"
        >
          <img
            src={logoSrc}
            alt="Club Universidad de Chile"
            className="w-full h-[58px] min-[651px]:h-[70px] object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Abrir menú"
          className="block min-[651px]:hidden bg-transparent border-0 text-white text-[26px] cursor-pointer"
        >
          ☰
        </button>

        <nav
          className={`${
            open
              ? 'flex flex-col items-start absolute top-[72px] left-0 right-0 bg-navy p-[22px]'
              : 'hidden min-[651px]:flex items-center'
          } gap-[13px] min-[901px]:gap-[26px] text-white text-[12px] min-[651px]:text-[10px] min-[901px]:text-[12px] font-extrabold`}
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="opacity-90 hover:text-[#ff6267] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#inscripcion"
          className="hidden min-[651px]:inline-flex items-center justify-center gap-[10px] rounded-[7px] px-[21px] py-[15px] font-extrabold text-[13px] bg-red text-white hover:bg-red-hover hover:-translate-y-[2px] transition-all duration-200"
        >
          AGENDA TU CLASE
        </Link>
      </div>
    </header>
  );
}