export const site = {
  name: 'Studio Aura',
  phone: '+34 600 111 222',
  email: 'hola@studioaura.es',
  address: 'Avenida Siglo XXI 18, Boadilla del Monte',
  shortAddress: 'Boadilla del Monte',
  whatsapp: 'https://wa.me/34600111222',
  hours: ['Lunes a viernes: 10:00 - 20:00', 'Sabados: 10:00 - 14:00']
};

export const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Galeria', href: '/galeria' },
  { label: 'Equipo', href: '/equipo' },
  { label: 'Opiniones', href: '/opiniones' },
  { label: 'Contacto', href: '/contacto' }
];

export const services = [
  {
    title: 'Corte mujer',
    price: 'desde 38 euros',
    tag: 'Forma y movimiento',
    text: 'Corte adaptado a facciones, textura y rutina diaria, con lavado, acabado y pautas de mantenimiento.'
  },
  {
    title: 'Corte hombre',
    price: 'desde 24 euros',
    tag: 'Precision natural',
    text: 'Cortes limpios, degradados suaves y asesoramiento para mantener el estilo entre visitas.'
  },
  {
    title: 'Coloracion',
    price: 'desde 46 euros',
    tag: 'Brillo a medida',
    text: 'Color global, matiz o cobertura con formulas profesionales y diagnostico previo de la fibra.'
  },
  {
    title: 'Mechas y balayage',
    price: 'desde 78 euros',
    tag: 'Luz estrategica',
    text: 'Tecnicas de aclarado personalizadas para conseguir dimension, transiciones suaves y un rubio elegante.'
  },
  {
    title: 'Tratamientos capilares',
    price: 'desde 32 euros',
    tag: 'Ritual de cuidado',
    text: 'Hidratacion, reparacion, brillo y control del encrespamiento con protocolos segun necesidad.'
  },
  {
    title: 'Peinados para eventos',
    price: 'desde 42 euros',
    tag: 'Acabado duradero',
    text: 'Ondas, recogidos y styling para bodas, celebraciones y sesiones, con prueba disponible bajo cita.'
  }
];

export const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1100&q=85',
    alt: 'Estilista trabajando un corte con acabado pulido',
    type: 'Corte'
  },
  {
    src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1100&q=85',
    alt: 'Retrato editorial con peinado de ondas suaves',
    type: 'Styling'
  },
  {
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85',
    alt: 'Interior de salon de peluqueria elegante',
    type: 'Salon'
  },
  {
    src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1100&q=85',
    alt: 'Detalle de coloracion profesional en cabello',
    type: 'Color'
  },
  {
    src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1100&q=85',
    alt: 'Herramientas profesionales de peluqueria en salon',
    type: 'Salon'
  },
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85',
    alt: 'Cabello largo brillante con acabado natural',
    type: 'Tratamiento'
  },
  {
    src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1100&q=85',
    alt: 'Proceso de peinado profesional en salon',
    type: 'Styling'
  },
  {
    src: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1100&q=85',
    alt: 'Salon de belleza con ambiente cuidado',
    type: 'Salon'
  }
];

export const galleryCategories = [
  {
    id: 'color',
    label: 'Color',
    title: 'Color',
    text: 'Coloracion, mechas y balayage con asesoramiento personalizado para conseguir un resultado natural y cuidado.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=85',
        alt: 'Detalle de coloracion profesional en cabello'
      },
      {
        src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
        alt: 'Cabello largo con resultado luminoso'
      },
      {
        src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=85',
        alt: 'Estilista revisando tono y brillo del cabello'
      },
      {
        src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=85',
        alt: 'Tonos rubios con acabado editorial'
      },
      {
        src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85',
        alt: 'Proceso de mechas y acabado brillante'
      }
    ]
  },
  {
    id: 'corte',
    label: 'Corte',
    title: 'Corte',
    text: 'Cortes adaptados al estilo, rostro y rutina de cada cliente.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=85',
        alt: 'Corte de mujer con acabado pulido'
      },
      {
        src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85',
        alt: 'Estilista trabajando detalle de corte'
      },
      {
        src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85',
        alt: 'Corte masculino moderno en barberia'
      },
      {
        src: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=85',
        alt: 'Detalle de cabello corto y textura'
      },
      {
        src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=85',
        alt: 'Cambio de look con corte profesional'
      }
    ]
  },
  {
    id: 'styling',
    label: 'Styling',
    title: 'Styling',
    text: 'Peinados y styling para el dia a dia, eventos y ocasiones especiales.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=85',
        alt: 'Ondas suaves con acabado editorial'
      },
      {
        src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85',
        alt: 'Herramientas de styling profesional'
      },
      {
        src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
        alt: 'Cabello largo peinado con brillo'
      },
      {
        src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=85',
        alt: 'Peinado para evento y maquillaje suave'
      },
      {
        src: 'https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=1200&q=85',
        alt: 'Brushing con acabado natural'
      }
    ]
  },
  {
    id: 'tratamientos',
    label: 'Tratamientos',
    title: 'Tratamientos',
    text: 'Tratamientos capilares para mejorar brillo, suavidad, fuerza y salud del cabello.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
        alt: 'Cabello hidratado con brillo natural'
      },
      {
        src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85',
        alt: 'Productos profesionales para cuidado capilar'
      },
      {
        src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85',
        alt: 'Zona de cuidado y lavado en salon'
      },
      {
        src: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85',
        alt: 'Productos de hidratacion y cuidado profesional'
      },
      {
        src: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=85',
        alt: 'Texturas de producto cosmetico profesional'
      }
    ]
  },
  {
    id: 'salon',
    label: 'Salon',
    title: 'Salon',
    text: 'Un espacio cuidado, comodo y elegante para disfrutar de una experiencia profesional.',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85',
        alt: 'Interior elegante de salon de peluqueria'
      },
      {
        src: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1200&q=85',
        alt: 'Salon de belleza con ambiente premium'
      },
      {
        src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85',
        alt: 'Detalle de herramientas y recepcion del salon'
      },
      {
        src: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=85',
        alt: 'Sillones de peluqueria en espacio luminoso'
      },
      {
        src: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1200&q=85',
        alt: 'Detalle de interiorismo en salon de belleza'
      }
    ]
  }
];

export const stylists = [
  {
    name: 'Clara Vidal',
    role: 'Directora creativa y colorista',
    image: 'https://images.unsplash.com/photo-1491349174775-aaafddd81942?auto=format&fit=crop&w=900&q=85',
    bio: 'Especialista en balayage luminoso y cambios de color con acabado natural. Le gusta empezar cada cita con una escucha honesta.'
  },
  {
    name: 'Marta Soler',
    role: 'Corte, textura y eventos',
    image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=900&q=85',
    bio: 'Trabaja cortes con movimiento, ondas pulidas y recogidos suaves para invitadas que buscan elegancia sin rigidez.'
  },
  {
    name: 'Leo Aranda',
    role: 'Estilismo masculino y grooming',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
    bio: 'Cuida la precision del corte masculino, el mantenimiento de barba y los acabados faciles de peinar en casa.'
  }
];

export const testimonials = [
  {
    name: 'Lucia M.',
    service: 'Balayage miel',
    text: 'Me explicaron que tono favorecia mi piel y no prometieron imposibles. El resultado quedo luminoso, muy fino y facil de mantener.'
  },
  {
    name: 'Paula R.',
    service: 'Corte y tratamiento',
    text: 'Hacia tiempo que no salia de una peluqueria sintiendo que el corte tenia sentido. Sigue cayendo bien semanas despues.'
  },
  {
    name: 'Andrea G.',
    service: 'Peinado de invitada',
    text: 'Me hicieron unas ondas suaves para una boda y aguantaron toda la noche. Puntuales, tranquilas y con muchisimo gusto.'
  },
  {
    name: 'Nerea S.',
    service: 'Coloracion',
    text: 'El color se ve caro, no plano. Me gusto especialmente que revisaran la salud del cabello antes de decidir la tecnica.'
  },
  {
    name: 'Carmen B.',
    service: 'Corte mujer',
    text: 'El salon es precioso sin ser frio. Se nota que cuidan el detalle, desde el diagnostico hasta como te explican el secado.'
  },
  {
    name: 'Sofia T.',
    service: 'Tratamiento capilar',
    text: 'Fui con el pelo apagado y sali con brillo real, sin sensacion pesada. Una experiencia muy calmada y profesional.'
  }
];

export const advantages = [
  'Diagnostico previo en cada servicio',
  'Coloracion tecnica con acabado natural',
  'Agenda cuidada y citas sin prisas',
  'Productos profesionales seleccionados'
];
