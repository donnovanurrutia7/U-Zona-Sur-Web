export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
}

export interface GlobalConfig {
  telefonoWhatsApp?: string;
  mensajeWhatsApp?: string;
  correoContacto?: string;
  instagramUrl?: string;
  logoHeader?: StrapiMedia | null;
}

export interface HeroSection {
  eyebrow?: string;
  tituloPrincipal?: string;
  tituloDestacado?: string;
  descripcion?: string;
  imagenFondo?: StrapiMedia | null;
  notaInferior?: string;
}

export interface PromocionActiva {
  activa?: boolean;
  kicker?: string;
  titulo?: string;
  tituloDestacado?: string;
  descripcion?: string;
  vigenciaTexto?: string;
  afiche?: StrapiMedia | null;
  mostrarWhatsApp?: boolean;
}

export interface ValorInstitucional {
  id: number;
  numero: string;
  nombre: string;
}

export interface NosotrosSection {
  kicker?: string;
  titulo?: string;
  parrafo1?: string;
  parrafo2?: string;
  imagenEquipo?: StrapiMedia | null;
  etiquetaFoto?: string;
  valores?: ValorInstitucional[];
}

export interface PilarProyeccion {
  id: number;
  numero: string;
  titulo: string;
  descripcion: string;
}

export interface ProyeccionSection {
  id?: number;
  kicker?: string;
  titulo?: string;
  descripcion?: string;
  imagenLateral?: StrapiMedia | null;
  textoImagen?: string;
  textoBoton?: string;
  urlBoton?: string;
  pilares?: PilarProyeccion[];
}

export interface Programa {
  id: number;
  documentId: string;
  orden?: number;
  etiquetaNumero?: string;
  titulo: string;
  descripcion?: string;
  subtituloCorto?: string;
  edades?: string;
  horarios?: string;
  valorMensual?: string;
  imagen?: StrapiMedia | null;
  slug?: string;
  destacado?: boolean;
  caracteristicas?: string;
  galeria?: any[];
  galeria_items?: Array<{
    id: number;
    documentId?: string;
    titulo?: string;
    archivo?: StrapiMedia | StrapiMedia[] | null;
  }> | null;
}

export interface Sede {
  id: number;
  documentId: string;
  orden?: number;
  nombre: string;
  tipoFormacion?: string;
  direccion?: string;
  recinto?: string;
  diasEntrenamiento?: string;
  horariosDetalle?: string;
  telefono?: string;
  correo?: string;
  edades?: string;
  director?: string;
  notaAclaratoria?: string;
  googleMapsQuery?: string;
}

export interface Noticia {
  id: number;
  documentId: string;
  titulo: string;
  slug: string;
  categoria?: string;
  resumen?: string;
  contenido?: string;
  imagen?: StrapiMedia | null;
  fechaPublicacion?: string;
}

export interface CuerpoTecnico {
  id: number;
  documentId?: string;
  nombre: string;
  cargo: string;
  especialidad?: string;
  foto?: any;
  descripcion?: string;
  orden?: number;
}

export interface JugadorCadete {
  id: number;
  documentId?: string;
  nombre: string;
  categoria?: string;
  posicion?: string;
  anioIngreso?: string;
  foto?: any;
  historia?: string;
}

export interface ExperienciaInternacional {
  id: number;
  documentId?: string;
  titulo: string;
  anio?: string;
  destino?: string;
  descripcion?: string;
  portada?: any;
  galeria?: any[];
  videoUrl?: string;
  destacada?: boolean;
}

export interface GaleriaItem {
  id: number;
  documentId?: string;
  titulo: string;
  categoria: string;
  archivo?: any;
  videoUrl?: string;
  fecha?: string;
  sede?: {
    id: number;
    documentId?: string;
    nombre: string;
  } | null;
  programa?: {
    id: number;
    documentId?: string;
    titulo: string;
    slug?: string;
    etiquetaNumero?: string;
  } | null;
}

export interface Auspiciador {
  id: number;
  documentId?: string;
  nombre: string;
  logo?: any;
  etiquetaSuperior?: string;
  subtituloInferior?: string;
  url?: string;
  orden?: number;
}

export interface HitoHistoria {
  id?: number;
  etapa: string;
  titulo: string;
  descripcion: string;
}

export interface HistoriaPageData {
  kicker?: string;
  tituloPrincipal?: string;
  tituloDestacado?: string;
  bajada?: string;
  relatoKicker?: string;
  relatoTitulo?: string;
  parrafo1?: string;
  parrafo2?: string;
  citaDestacada?: string;
  hitosKicker?: string;
  hitosTitulo?: string;
  hitosTituloDestacado?: string;
  hitos?: HitoHistoria[];
  pilaresTitulo?: string;
  pilares?: ValorInstitucional[];
  ctaKicker?: string;
  ctaTitulo?: string;
  ctaDescripcion?: string;
}

export interface ProyectoPageData {
  id?: number;
  heroKicker?: string;
  heroTitulo?: string;
  heroDescripcion?: string;
  misionKicker?: string;
  misionTitulo?: string;
  misionDescripcion?: string;
  visionKicker?: string;
  visionTitulo?: string;
  visionDescripcion?: string;
  metodologiaKicker?: string;
  metodologiaTitulo?: string;
  metodologiaDescripcion?: string;
  aspectosMetodologia?: PilarProyeccion[];
  conviccionesKicker?: string;
  conviccionesTitulo?: string;
  convicciones?: string;
  pilaresTitulo?: string;
  pilaresDescripcion?: string;
  beneficiosKicker?: string;
  beneficiosTitulo?: string;
  beneficios?: string;
  ctaKicker?: string;
  ctaTitulo?: string;
  ctaDescripcion?: string;
  ctaTextoBoton?: string;
  ctaUrlBoton?: string;
}