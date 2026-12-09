import { fetchStrapi } from '@/lib/strapi-server';
import {
  GlobalConfig,
  HeroSection,
  PromocionActiva,
  NosotrosSection,
  ProyeccionSection,
  Programa,
  Sede,
  Noticia,
} from '@/types/strapi';
import {
  DEFAULT_GLOBAL_CONFIG,
  DEFAULT_HERO,
  DEFAULT_PROMO,
  DEFAULT_NOSOTROS,
  DEFAULT_PROYECCION,
  DEFAULT_PROGRAMAS,
  DEFAULT_SEDES,
  DEFAULT_NOTICIAS,
} from '@/lib/defaults';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PromoStrip from '@/components/PromoStrip';
import Nosotros from '@/components/Nosotros';
import Programas from '@/components/Programas';
import Sedes from '@/components/Sedes';
import Proyeccion from '@/components/Proyeccion';
import Noticias from '@/components/Noticias';
import InscripcionForm from '@/components/InscripcionForm';
import Footer from '@/components/Footer';

export default async function HomePage() {
  const [
    globalConfig,
    heroData,
    promoData,
    nosotrosData,
    proyeccionData,
    programas,
    sedes,
    noticias,
  ] = await Promise.all([
    fetchStrapi<GlobalConfig>('/global-config?populate=*', DEFAULT_GLOBAL_CONFIG),
    fetchStrapi<HeroSection>('/hero-section?populate=*', DEFAULT_HERO),
    fetchStrapi<PromocionActiva>('/promocion-activa?populate=*', DEFAULT_PROMO),
    fetchStrapi<NosotrosSection>('/nosotros-section?populate=*', DEFAULT_NOSOTROS),
    fetchStrapi<ProyeccionSection>('/proyeccion-section?populate=*', DEFAULT_PROYECCION),
    fetchStrapi<Programa[]>('/programas?populate=*&sort=orden:asc', []),
    fetchStrapi<Sede[]>('/sedes?sort=orden:asc', []),
    fetchStrapi<Noticia[]>('/noticias?populate=*&sort=fechaPublicacion:desc', []),
  ]);

  // Mantiene los 5 programas, 5 sedes y 3 noticias del diseño mientras van cargando todo en Strapi
  const listaProgramas = programas.length >= 5 ? programas : DEFAULT_PROGRAMAS;
  const listaSedes =
    sedes.length >= 5
      ? sedes
      : DEFAULT_SEDES.map((def) => sedes.find((s) => s.nombre === def.nombre) || def);
  const listaNoticias = noticias.length > 0 ? noticias : DEFAULT_NOTICIAS;

  
  return (
    <>
      <Navbar config={globalConfig} />
      <main>
        <Hero data={heroData} />
        <PromoStrip data={promoData} />
        <Nosotros data={nosotrosData} />
        <Programas programas={listaProgramas} />
        <Sedes sedes={listaSedes} />
        <Proyeccion data={proyeccionData} />
        <Noticias noticias={listaNoticias} />
        <InscripcionForm sedes={listaSedes} programas={listaProgramas} />
      </main>
      <Footer config={globalConfig} />
    </>
  );
}