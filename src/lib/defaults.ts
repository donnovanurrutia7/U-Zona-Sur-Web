import {
  GlobalConfig,
  HeroSection,
  PromocionActiva,
  NosotrosSection,
  ProyeccionSection,
  Programa,
  Sede,
  Noticia,
  CuerpoTecnico,
  JugadorCadete,
  ExperienciaInternacional,
  GaleriaItem,
  Auspiciador,
} from '@/types/strapi';

export const DEFAULT_GLOBAL_CONFIG: GlobalConfig = {
  telefonoWhatsApp: '56994320808',
  mensajeWhatsApp:
    'Hola, quiero información sobre las Escuelas Oficiales Universidad de Chile Zona Sur',
  correoContacto: 'jefetecnicoescuelasudechile@gmail.com',
  instagramUrl: 'https://www.instagram.com/escuelasudechilezonasur/',
};

export const DEFAULT_HERO: HeroSection = {
  eyebrow: 'FÚTBOL FORMATIVO · ZONA SUR',
  tituloPrincipal: 'EL SUEÑO\nEMPIEZA',
  tituloDestacado: 'EN LA CANCHA.',
  descripcion:
    'Formamos jugadores. Acompañamos personas. Una escuela, muchos caminos para crecer. Vive el fútbol con nuestras Escuelas Oficiales Universidad de Chile Zona Sur.',
  notaInferior: 'INICIACIÓN  /  FORMACIÓN AVANZADA  /  ADULTOS',
};

export const DEFAULT_PROMO: PromocionActiva = {
  activa: true,
  kicker: 'PROMOCIÓN ESPECIAL · ZONA SUR',
  titulo: 'MATRÍCULA',
  tituloDestacado: 'GRATIS',
  descripcion:
    'Además, 10% de descuento en planes mensuales. Revisa las condiciones y disponibilidad directamente con la administración de la escuela.',
  vigenciaTexto:
    'Promoción indicada en la pieza oficial: válida desde el 14 de noviembre de 2026 · Cupos limitados.',
};

export const DEFAULT_NOSOTROS: NosotrosSection = {
  kicker: '01 / SOMOS ZONA SUR',
  titulo: 'MUCHO MÁS\nQUE FÚTBOL.',
  parrafo1:
    'Un proyecto deportivo que acompaña a cada jugador dentro y fuera de la cancha. Combinamos aprendizaje técnico, trabajo en equipo y una formación centrada en las personas.',
  parrafo2:
    'Nuestro cuerpo técnico y las áreas de apoyo trabajan con una misma meta: que cada jugador crezca, disfrute y encuentre su mejor versión.',
  etiquetaFoto: 'FORMACIÓN · COMPROMISO · EQUIPO',
  valores: [
    { id: 1, numero: '01', nombre: 'RESPETO' },
    { id: 2, numero: '02', nombre: 'DISCIPLINA' },
    { id: 3, numero: '03', nombre: 'COMPROMISO' },
    { id: 4, numero: '04', nombre: 'RESPONSABILIDAD' },
    { id: 5, numero: '05', nombre: 'ACTITUD' },
  ],
};

export const DEFAULT_PROGRAMAS: Programa[] = [
  {
    id: 1,
    documentId: 'fallback-prog-1',
    orden: 1,
    etiquetaNumero: '01 / INICIACIÓN',
    titulo: 'SUS PRIMEROS PASOS,\nSU PRIMERA PASIÓN.',
    descripcion: 'Aprender jugando: coordinación, habilidades básicas y confianza con el balón.',
    subtituloCorto: 'Para quienes comienzan',
    slug: 'iniciacion',
    destacado: false,
  },
  {
    id: 2,
    documentId: 'fallback-prog-2',
    orden: 2,
    etiquetaNumero: '02 / TECNIFICACIÓN',
    titulo: 'MÁS TÉCNICA.\nMÁS CONFIANZA.',
    descripcion: 'Desarrolla el control, el pase y la toma de decisiones con un trabajo progresivo.',
    subtituloCorto: 'Para seguir creciendo',
    slug: 'tecnificacion',
    destacado: true,
  },
  {
    id: 3,
    documentId: 'fallback-prog-3',
    orden: 3,
    etiquetaNumero: '03 / CFYP',
    titulo: 'LLEVA TU JUEGO\nAL SIGUIENTE NIVEL.',
    descripcion: 'Centro de Formación y Perfeccionamiento: trabajo avanzado y desarrollo deportivo.',
    subtituloCorto: 'Formación avanzada',
    slug: 'cfyp',
    destacado: true,
  },
  {
    id: 4,
    documentId: 'fallback-prog-4',
    orden: 4,
    etiquetaNumero: '04 / PERSONALIZADOS',
    titulo: 'UN ENTRENAMIENTO\nA TU MEDIDA.',
    descripcion: 'Sesiones enfocadas en tus objetivos y necesidades individuales.',
    subtituloCorto: 'Atención individual',
    slug: 'entrenamiento-personalizado',
    destacado: false,
  },
  {
    id: 5,
    documentId: 'fallback-prog-5',
    orden: 5,
    etiquetaNumero: '05 / FÚTBOL PARA ADULTOS',
    titulo: 'LA PASIÓN\nNO TIENE EDAD.',
    descripcion: 'Un espacio para entrenar, mejorar tu juego y disfrutar en equipo.',
    subtituloCorto: 'Programa para adultos',
    slug: 'futbol-adultos',
    destacado: true,
  },
];

export const DEFAULT_SEDES: Sede[] = [
  {
    id: 1,
    documentId: 'fallback-sede-1',
    orden: 1,
    nombre: 'San Bernardo',
    tipoFormacion: 'FORMACIÓN DEPORTIVA',
    direccion: 'Av. El Barrancón 3120',
    recinto: 'Centro de Eventos El Barrancón',
    diasEntrenamiento: 'Sábados',
    horariosDetalle: 'Horarios específicos no publicados',
    telefono: '994320808',
    correo: 'jefetecnicoescuelasudechile@gmail.com',
    edades: '4 a 17 años',
    director: 'Diego Pérez López',
    googleMapsQuery: 'Av. El Barrancón 3120, San Bernardo, Chile',
  },
  {
    id: 2,
    documentId: 'fallback-sede-2',
    orden: 2,
    nombre: 'Paine',
    tipoFormacion: 'MASCULINO Y FEMENINO',
    direccion: 'Calle 9 Oriente, Parcela 222',
    recinto: 'Complejo Deportivo Fátima Paine',
    diasEntrenamiento: 'Sábados',
    horariosDetalle: 'Horarios específicos no publicados',
    telefono: '994320808',
    correo: 'jefetecnicoescuelasudechile@gmail.com',
    edades: '4 a 17 años',
    director: 'Diego Pérez López',
    googleMapsQuery: 'Calle 9 Oriente Parcela 222, Paine, Chile',
  },
  {
    id: 3,
    documentId: 'fallback-sede-3',
    orden: 3,
    nombre: 'Pirque',
    tipoFormacion: 'FORMACIÓN DEPORTIVA',
    direccion: 'Av. Alcalde Hernán Prieto 7220',
    recinto: 'Estadio Municipal de Pirque',
    diasEntrenamiento: 'Domingos',
    horariosDetalle: 'Horarios específicos no publicados',
    telefono: '994320808',
    correo: 'jefetecnicoescuelasudechile@gmail.com',
    edades: '4 a 17 años',
    director: 'Diego Pérez López',
    googleMapsQuery: 'Av. Alcalde Hernán Prieto 7220, Pirque, Chile',
  },
  {
    id: 4,
    documentId: 'fallback-sede-4',
    orden: 4,
    nombre: 'Buin',
    tipoFormacion: 'FORMACIÓN DEPORTIVA',
    direccion: 'Av. Teniente Merino 2569, Linderos',
    recinto: 'Centro Deportivo Linderos Park',
    diasEntrenamiento: 'Lunes a viernes',
    horariosDetalle: 'Horarios específicos no publicados',
    telefono: '994320808',
    correo: 'jefetecnicoescuelasudechile@gmail.com',
    edades: '4 a 17 años',
    director: 'Diego Pérez López',
    notaAclaratoria:
      'El directorio oficial publica Buin - Zona Sur en esta dirección de Linderos Park. No muestra una dirección distinta para otra sede Buin.',
    googleMapsQuery: 'Av. Teniente Merino 2569, Linderos, Buin, Chile',
  },
  {
    id: 5,
    documentId: 'fallback-sede-5',
    orden: 5,
    nombre: 'Linderos Park (CFYP)',
    tipoFormacion: 'FORMACIÓN AVANZADA · CFYP',
    direccion: 'Av. Teniente Merino 2569, Linderos',
    recinto: 'Centro Deportivo Linderos Park',
    diasEntrenamiento: 'Lunes a viernes',
    horariosDetalle: 'Horarios específicos no publicados',
    telefono: '994320808',
    correo: 'jefetecnicoescuelasudechile@gmail.com',
    edades: '4 a 17 años',
    director: 'Diego Pérez López',
    notaAclaratoria:
      'El directorio oficial publica Buin - Zona Sur en esta dirección de Linderos Park. No muestra una dirección distinta para otra sede Buin.',
    googleMapsQuery: 'Av. Teniente Merino 2569, Linderos, Buin, Chile',
  },
];

export const DEFAULT_PROYECCION: ProyeccionSection = {
  kicker: '04 / PROYECCIÓN DEPORTIVA',
  titulo: 'ENTRENAR HOY.\nSOÑAR EN GRANDE.',
  descripcion:
    'Acompañamos el crecimiento de nuestros jugadores y abrimos espacios para que sigan desarrollando su potencial.',
  pilares: [
    {
      id: 1,
      numero: '01',
      titulo: 'Evaluación y captación',
      descripcion:
        'Seguimiento del desarrollo y procesos de proyección al fútbol formativo de Universidad de Chile.',
    },
    {
      id: 2,
      numero: '02',
      titulo: 'Competir para crecer',
      descripcion:
        'Torneos, competencias y encuentros con clubes profesionales como parte del aprendizaje.',
    },
    {
      id: 3,
      numero: '03',
      titulo: 'Experiencias que forman',
      descripcion:
        'Giras y experiencias deportivas nacionales e internacionales que amplían horizontes.',
    },
  ],
};

export const DEFAULT_NOTICIAS: Noticia[] = [
  {
    id: 1,
    documentId: 'fallback-not-1',
    categoria: 'COMPETENCIAS',
    titulo: 'CADA PARTIDO, UNA OPORTUNIDAD PARA CRECER.',
    slug: 'cada-partido-una-oportunidad',
    resumen: 'Torneos, encuentros y el aprendizaje de competir en equipo.',
  },
  {
    id: 2,
    documentId: 'fallback-not-2',
    categoria: 'EXPERIENCIAS · ARGENTINA',
    titulo: 'UNA EXPERIENCIA INTERNACIONAL INOLVIDABLE.',
    slug: 'experiencia-internacional-argentina',
    resumen:
      'Nuestra escuela viajó a Argentina para participar de una experiencia deportiva que fue todo un éxito. Una oportunidad para compartir, competir y seguir creciendo dentro y fuera de la cancha.',
  },
  {
    id: 3,
    documentId: 'fallback-not-3',
    categoria: 'INFORMACIÓN · MATRÍCULAS',
    titulo: 'MATRÍCULA GRATIS Y 10% DE DESCUENTO.',
    slug: 'matricula-gratis-descuento',
    resumen:
      'Promoción indicada desde el 14 de noviembre de 2026 en planes mensuales. Consulta condiciones y cupos disponibles.',
  },
];
export const DEFAULT_CUERPO_TECNICO: CuerpoTecnico[] = [
  {
    id: 1,
    nombre: 'Diego Pérez López',
    cargo: 'Director General y Jefe Técnico',
    especialidad: 'Dirección Deportiva y Metodología Formativa',
    descripcion: 'Lidera el proyecto formativo desde 2009 en las sedes de San Bernardo, Buin, Paine y Pirque.',
    orden: 1,
  },
  {
    id: 2,
    nombre: 'Equipo de Entrenadores y Preparadores Físicos',
    cargo: 'Cuerpo Técnico Multidisciplinario',
    especialidad: 'Fútbol Formativo, Preparación Física y Arqueros',
    descripcion: 'Profesionales especializados en el desarrollo integral técnico, táctico y físico por etapas.',
    orden: 2,
  },
  {
    id: 3,
    nombre: 'Área Salud y Rendimiento CFYP',
    cargo: 'Kinesiología, Psicología Deportiva y Nutrición',
    especialidad: 'Acompañamiento Integral del Deportista',
    descripcion: 'Soporte clínico, mental y nutricional para los jugadores del Centro de Formación y Perfeccionamiento.',
    orden: 3,
  },
];

export const DEFAULT_CADETES: JugadorCadete[] = [
  {
    id: 1,
    nombre: 'Cantera Zona Sur en el CDA',
    categoria: 'Fútbol Formativo Universidad de Chile',
    posicion: 'Proyección Oficial',
    anioIngreso: '2026',
    historia: 'Jugadores formados en nuestras escuelas y en el programa CFYP de Linderos Park que han superado los filtros de captación e ingresado a las series menores de Universidad de Chile.',
  },
];

export const DEFAULT_EXPERIENCIAS: ExperienciaInternacional[] = [
  {
    id: 1,
    titulo: 'BARCELONA EXPERIENCE TERRASSA 2027',
    anio: 'Agosto 2027',
    destino: 'Barcelona, España',
    destacada: true,
    descripcion:
      'Nuestra próxima gira deportiva internacional a Barcelona, España, programada para agosto de 2027 en alianza oficial con Experience Terrassa. Una oportunidad única para vivir una experiencia futbolística, formativa y cultural de primer nivel en Europa.',
  },
  {
    id: 2,
    titulo: 'BUENOS AIRES EXPERIENCE 2026',
    anio: '2026',
    destino: 'Buenos Aires, Argentina',
    destacada: false,
    descripcion:
      'Gira deportiva internacional en Argentina donde nuestros jugadores compitieron, entrenaron y compartieron junto a importantes instituciones del fútbol formativo internacional.',
  },
];

export const DEFAULT_GALERIA: GaleriaItem[] = [
  {
    id: 1,
    titulo: 'Entrenamientos Formativos Zona Sur',
    categoria: 'entrenamientos',
    fecha: '2026-11-15',
  },
  {
    id: 2,
    titulo: 'Torneo Nacional de Escuelas Oficiales',
    categoria: 'competencias',
    fecha: '2026-10-20',
  },
  {
    id: 3,
    titulo: 'Visita Oficial al Centro Deportivo Azul (CDA)',
    categoria: 'actividades',
    fecha: '2026-09-12',
  },
  {
    id: 4,
    titulo: 'Ceremonia de Premiación Familia Azul',
    categoria: 'premiaciones',
    fecha: '2026-12-05',
  },
];

export const DEFAULT_AUSPICIADORES: Auspiciador[] = [
  {
    id: 1,
    nombre: 'TRAIN',
    urlWeb: 'https://www.instagram.com/trainchile/',
    orden: 1,
  },
  {
    id: 2,
    nombre: 'CERDEP',
    urlWeb: 'https://www.cerdep.cl',
    orden: 2,
  },
  {
    id: 3,
    nombre: 'EXPERIENCE TERRASSA',
    urlWeb: 'https://www.experienceterrassa.com',
    orden: 3,
  },
];