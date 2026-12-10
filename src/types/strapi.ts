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
  kicker?: string;
  titulo?: string;
  descripcion?: string;
  imagenLateral?: StrapiMedia | null;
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