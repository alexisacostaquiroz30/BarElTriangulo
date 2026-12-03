export type ReviewCategory = 'desayuno' | 'tapas';
export type MenuCategoryId = 'desayunos' | 'tapas' | 'bebidas_postres';

export interface CustomerReview {
  id: string;
  author: string;
  profile: string;
  category: ReviewCategory;
  isLocalGuide: boolean;
  scores?: {
    comida: number;
    servicio: number;
    ambiente: number;
  };
  visitDetails?: string[];
  highlight: string;
  improvementNote?: string;
  originalQuote: string;
}

export interface MenuItem {
  id: string;
  nombre: string;
  descripcion: string;
  precioOrientativo: string;
  destacado: boolean;
  etiquetas: string[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  nombre: string;
  horarioReferencia: string;
  items: MenuItem[];
}

export const BUSINESS_INFO = {
  nombre: 'Bar el Triángulo',
  marca: 'BARELTRIANGULO',
  direccion: 'C. Sta. María de Gracia, 52',
  codigoPostal: '41900',
  localidad: 'Camas, Sevilla',
  comunidad: 'Andalucía, España',
  placeId: 'ChIJJcjc-nJrEg0R8t_WpCRhXvQ',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bar+el+Tri%C3%A1ngulo+Camas+Sevilla&query_place_id=ChIJJcjc-nJrEg0R8t_WpCRhXvQ',
  valoracionMedia: '4,0',
  totalResenas: '+200',
  horariosResumen: 'L-J 6:00 a 0:00 · V-S 6:00 a 1:00 · D cerrado',
  horariosLista: [
    { dias: 'Lunes a jueves', horas: '06:00 – 00:00' },
    { dias: 'Viernes y sábado', horas: '06:00 – 01:00' },
    { dias: 'Domingo', horas: 'Cerrado' },
  ],
  aparcamiento:
    'Amplio aparcamiento gratuito al aire libre justo delante y estacionamiento en la calle habitualmente disponible.',
  accesibilidad: [
    'Entrada accesible',
    'Aseos accesibles',
    'Asientos accesibles',
  ],
  servicios: [
    'Consumo en local',
    'Servicio en mesa',
    'Terraza al aire libre',
    'Reservas',
  ],
  noDisponible: 'Solo consumo en el local (no disponible para llevar ni a domicilio).',
  metodosPago: [
    'Efectivo',
    'Tarjeta de crédito',
    'Tarjeta de débito',
    'Pagos móviles NFC',
  ],
  ambiente: [
    'Informal',
    'Acogedor',
    'Tranquilo',
    'Desayunos tempranos',
    'Comidas en solitario',
    'Cenas',
    'Grupos y familia',
  ],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'desayunos',
    nombre: 'Desayunos (desde las 6:00 AM)',
    horarioReferencia: '06:00 – 12:00',
    items: [
      {
        id: 'des-1',
        nombre: 'Media ración de churros con chocolate',
        descripcion:
          'Churros recién hechos acompañados de chocolate denso y poco dulce, uno de los favoritos de nuestros clientes.',
        precioOrientativo: '1 – 10 € (desayuno completo)',
        destacado: true,
        etiquetas: ['Desayuno', 'Favorito clientes', 'Churros'],
      },
      {
        id: 'des-2',
        nombre: 'Tostadas tradicionales',
        descripcion:
          'Pan de desayuno con aceite de oliva virgen extra, tomate triturado, mantequilla o embutidos.',
        precioOrientativo: '1 – 10 € (desayuno completo)',
        destacado: false,
        etiquetas: ['Desayuno', 'Tostadas'],
      },
      {
        id: 'des-3',
        nombre: 'Café de barra al momento',
        descripcion:
          'Café solo, cortado, con leche o manchado preparado al instante para empezar la mañana desde las 6:00.',
        precioOrientativo: '1 – 10 € (desayuno completo)',
        destacado: true,
        etiquetas: ['Desayuno', 'Café', 'Bebida'],
      },
    ],
  },
  {
    id: 'tapas',
    nombre: 'Tapeo Tradicional y Raciones',
    horarioReferencia: '12:00 – Cierre',
    items: [
      {
        id: 'tap-1',
        nombre: 'Tapas variadas de la casa',
        descripcion:
          'Recetas tradicionales andaluzas con raciones generosas y excelente relación calidad-precio.',
        precioOrientativo: 'Consultar en barra / carta',
        destacado: true,
        etiquetas: ['Tapas', 'Mediodía', 'Noche'],
      },
      {
        id: 'tap-2',
        nombre: 'Carnes y montaditos',
        descripcion:
          'Selección de carnes a la plancha y montaditos calientes ideales para compartir en mesa o terraza.',
        precioOrientativo: 'Consultar en barra / carta',
        destacado: true,
        etiquetas: ['Carnes', 'Montaditos', 'Raciones'],
      },
      {
        id: 'tap-3',
        nombre: 'Bocados rápidos y platos pequeños',
        descripcion:
          'Opciones ligeras y rápidas para acompañar una bebida a cualquier hora del día.',
        precioOrientativo: 'Consultar en barra / carta',
        destacado: false,
        etiquetas: ['Platos pequeños', 'Rápido'],
      },
    ],
  },
  {
    id: 'bebidas_postres',
    nombre: 'Postres y Bebidas',
    horarioReferencia: 'Todo el día',
    items: [
      {
        id: 'beb-1',
        nombre: 'Cervezas bien frías, vinos y licores',
        descripcion:
          'Caña fría, botellines, selección de vinos y combinados para el aperitivo o la noche.',
        precioOrientativo: 'Consultar en barra / carta',
        destacado: false,
        etiquetas: ['Cerveza', 'Vino', 'Licores'],
      },
      {
        id: 'beb-2',
        nombre: 'Postres de la casa',
        descripcion:
          'Opciones dulces para cerrar la comida o acompañar el café de sobremesa.',
        precioOrientativo: 'Consultar en barra / carta',
        destacado: false,
        etiquetas: ['Postres'],
      },
    ],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'desayuno-anonimo',
    author: 'Cliente (Desayuno)',
    profile: 'Autor anónimo · Desayuno',
    category: 'desayuno',
    isLocalGuide: false,
    scores: {
      comida: 4,
      servicio: 5,
      ambiente: 5,
    },
    visitDetails: [
      'Desayuno',
      '1–10 € por persona',
      '1, 2 o 3–4 personas',
      'Sin espera',
    ],
    highlight:
      'Churros muy buenos, chocolate denso y poco dulce; ambiente y servicio sobresalientes.',
    improvementNote:
      'El pan de las tostadas se quedó algo a deber por sensación de poco frescor.',
    originalQuote:
      'Me he pasado a comer un buen desayuno y como ví que tenían churros me pedí media ración. Qué buenos estaban los churros, el chocolate denso y poco dulce como me encanta. Las tostadas sí que se quedaron un poco a deber por el pan, que de sentía que era muy fresco. Por lo demás, amé el ambiente y el servicio.',
  },
  {
    id: 'nacho-lopez',
    author: 'Nacho López Raposo',
    profile: '3 reseñas · Hace 2 meses',
    category: 'tapas',
    isLocalGuide: false,
    scores: {
      comida: 4,
      servicio: 4,
      ambiente: 4,
    },
    visitDetails: ['Tapas', 'Comida rica y buena cantidad', 'Buen precio'],
    highlight:
      'Muy buena opción para tapear con buena cantidad, buen precio, ambiente agradable y personal atento.',
    originalQuote:
      'Muy buen sitio para comer tapas. La comida estaba muy rica, con buena cantidad y a buen precio. El ambiente es agradable y el personal muy atento y amable. Sin duda, un lugar para repetir y totalmente recomendable.',
  },
  {
    id: 'aracely-pereira',
    author: 'Aracely Pereira Vázquez',
    profile: 'Local Guide · 12 reseñas · 4 fotos · Hace 6 meses',
    category: 'tapas',
    isLocalGuide: true,
    scores: {
      comida: 5,
      servicio: 5,
      ambiente: 5,
    },
    visitDetails: ['Sabor y calidad', 'Ambiente acogedor', 'Trato cercano y profesional'],
    highlight:
      'Comida con sabor, calidad y cariño; entorno acogedor y atención cercana y profesional.',
    originalQuote:
      'Increíble experiencia de principio a fin. La comida estaba espectacular, con muchísimo sabor y se nota la calidad y el cariño en cada plato. El ambiente es súper agradable y acogedor, perfecto para disfrutar y sentirse a gusto. Pero lo mejor, sin duda, la atención: un trato cercano, amable y muy profesional que marca la diferencia. Da gusto encontrar sitios donde cuidan tanto los detalles y hacen que te sientas como en casa. Sin duda volveremos muchas veces más. Muy recomendable.',
  },
  {
    id: 'maria-moreno',
    author: 'Maria Moreno',
    profile: 'Local Guide · 276 reseñas · 1.299 fotos · Hace 4 años',
    category: 'desayuno',
    isLocalGuide: true,
    visitDetails: [
      'Desayuno',
      '1–10 € por persona',
      'Gran aparcamiento gratis justo delante',
    ],
    highlight:
      'Ideal para desayunar por rapidez, trato, calidad a precio razonable y amplio parking gratuito delante.',
    originalQuote:
      'Me encanta este bar para desayunar, siempre que desayuno fuera lo hago aqui porque me encanta el trato, la rapidez y el producto que ofrecen a los consumidores y a un precio bastante razonable. Lo recomiendo por todo lo anterior y porque su ubicación es perfecta, tiene un amplio parking gratuito al aire libre delante. De 10. Volveré sin ninguna duda.',
  },
  {
    id: 'migue',
    author: 'Migue',
    profile: 'Local Guide · 207 reseñas · 748 fotos · Hace 4 años',
    category: 'tapas',
    isLocalGuide: true,
    visitDetails: [
      'Terraza',
      'Variedad de tapas',
      'Buena relación calidad-precio',
    ],
    highlight:
      'Terraza, variedad de tapas, buena relación calidad-precio y atención excepcional del personal.',
    originalQuote:
      'Un bar con terraza con buena relación calidad precio. La atención por parte del personal es excepcional, y la comida está muy buena. Además tiene variedad de tapas para elegir',
  },
];
