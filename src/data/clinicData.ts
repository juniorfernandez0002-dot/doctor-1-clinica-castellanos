export interface Treatment {
  id: string;
  category: 'laser' | 'armonizacion' | 'quirurgico' | 'antiedad';
  name: string;
  tagline: string;
  pricePEN: number;
  promoPricePEN?: number;
  priceUSD: number;
  promoPriceUSD?: number;
  installments: number;
  duration: string;
  recovery: string;
  painLevel: string;
  image: string;
  indications: string[];
  results: string;
  technology: string;
  popular?: boolean;
}

export interface BeforeAfterCase {
  id: string;
  treatmentName: string;
  category: string;
  patientAge: string;
  sessions: string;
  beforeImg: string;
  afterImg: string;
  description: string;
  timeframe: string;
}

export const DOCTOR_PROFILE = {
  name: 'Dr. Adrián Castellanos',
  role: 'Director Médico · Especialista en Medicina Estética & Láser Avanzado',
  cmp: 'Colegiatura Médica Certificada · Registro Nacional de Especialistas',
  experience: '14+ Años de Práctica Médica Quirúrgica & Estética',
  proceduresCount: '+12,500',
  satisfactionRate: '99.4%',
  phone: '+51 987 654 321',
  phoneAlt: '+51 912 345 678',
  email: 'consultas@clinicacastellanos.pe',
  addressMiraflores: 'Torre Médica Miraflores, Piso 10 (Frente al Parque Kennedy), Lima',
  addressSanIsidro: 'Av. Conquistadores 850, San Isidro, Lima',
  hours: 'Lun - Vie: 9:00 am - 7:30 pm | Sáb: 9:00 am - 2:00 pm',
  bio: 'Especialista en medicina estética avanzada y pionero en Lima en la aplicación clínica de Láser CO2 Fraccionado UltraPulse y Fotona Dynamis 4D. Con formación internacional de posgrado en Barcelona, Milán y Dallas, su filosofía médica se basa en la "Natural Precision": devolver la armonía, juventud y tersura al rostro sin alterar jamás la identidad y expresividad del paciente.',
  fellowships: [
    'Miembro Titular de la Sociedad Peruana de Medicina Estética (SPME)',
    'Certificación Internacional en Dermatología Láser (ASLMS, EE.UU.)',
    'Master Injector en Ácido Hialurónico & Toxina Botulínica (Allergan / Galderma)',
    'Certificación Quirúrgica Ambulatoria en Blefaroplastia Láser (Milán, Italia)',
  ],
};

export const CLINIC_TREATMENTS: Treatment[] = [
  {
    id: 'laser-co2-ultrapulse',
    category: 'laser',
    name: 'Láser CO2 Fraccionado UltraPulse 4D',
    tagline: 'Efecto Piel de Porcelana & Eliminación de Cicatrices de Acné',
    pricePEN: 1800,
    promoPricePEN: 1290,
    priceUSD: 490,
    promoPriceUSD: 350,
    installments: 12,
    duration: '60 min',
    recovery: '4 - 6 días',
    painLevel: 'Mínimo / Anestesia tópica',
    image: '/images/clinic/laser-co2.webp',
    popular: true,
    technology: 'Láser CO2 Fraccionado Ablativo 10,600nm con Scanner Digital',
    indications: [
      'Secuelas profundas de acné en picahielo, furgón y onduladas',
      'Manchas rebeldes, léntigos solares y melasma foto-inducido',
      'Poros dilatados y textura cutánea irregular',
      'Líneas de expresión peribucales y patas de gallo',
    ],
    results: 'Renovación del 100% de la capa epidérmica y estimulación masiva de colágeno nuevo tipo I y III visible desde los 10 días.',
  },
  {
    id: 'rinomodelacion-avanzada',
    category: 'armonizacion',
    name: 'Rinomodelación Avanzada No Quirúrgica',
    tagline: 'Perfilado Nasal Armónico en 20 Minutos sin Quirófano',
    pricePEN: 1600,
    promoPricePEN: 1190,
    priceUSD: 430,
    promoPriceUSD: 320,
    installments: 12,
    duration: '25 min',
    recovery: 'Inmediata (0 días de reposo)',
    painLevel: 'Mínimo / Anestesia tópica',
    image: '/images/clinic/rinomodelacion.webp',
    popular: true,
    technology: 'Ácido Hialurónico Reticulado Alta Densidad (Juvederm Volux / Restylane Lyft)',
    indications: [
      'Giba o caballete nasal pronunciado',
      'Punta nasal caída o poco proyectada',
      'Asimetrías nasales leves o secuelas post-rinoplastia',
      'Definición del ángulo nasolabial',
    ],
    results: 'Corrección inmediata del perfil nasal recto y estilizado con duración de 14 a 18 meses.',
  },
  {
    id: 'armonizacion-full-face',
    category: 'armonizacion',
    name: 'Armonización Facial Full Face (Perfil de Modelo)',
    tagline: 'Definición Mandibular, Mentón & Pómulos de Alta Precisión',
    pricePEN: 2800,
    promoPricePEN: 2200,
    priceUSD: 750,
    promoPriceUSD: 590,
    installments: 12,
    duration: '45 min',
    recovery: '24 horas',
    painLevel: 'Confortable / Micro-cánulas atraumáticas',
    image: '/images/clinic/armonizacion-facial.webp',
    popular: true,
    technology: 'Protocolo MD Codes™ con Hialurónicos Cohesivos Allergan',
    indications: [
      'Mandíbula poco marcada o sin ángulo definido',
      'Mentón retruido o desproporcionado respecto a los labios',
      'Pérdida de volumen en pómulos por envejecimiento o genética',
      'Flacidez en el tercio inferior del rostro',
    ],
    results: 'Rostro angulado, estilizado y rejuvenecido con contornos cinematográficos naturales.',
  },
  {
    id: 'labios-rusos-volume',
    category: 'armonizacion',
    name: 'Diseño & Aumento de Labios Rusos (Russian Lips)',
    tagline: 'Volumen Vertical Elegante, Arco de Cupido & Cero Proyección Exagerada',
    pricePEN: 1200,
    promoPricePEN: 890,
    priceUSD: 320,
    promoPriceUSD: 240,
    installments: 12,
    duration: '30 min',
    recovery: '24 - 48 horas',
    painLevel: 'Mínimo / Con Lidocaína médica',
    image: '/images/clinic/labios-rusos.webp',
    technology: 'Ácido Hialurónico Ultra-Suave Juvederm Ultra XC / Volbella',
    indications: [
      'Labios delgados o sin soporte estructural',
      'Asimetrías en labio superior o inferior',
      'Pérdida de hidratación y código de barras labial',
      'Deseo de arco de cupido definido y vertical',
    ],
    results: 'Labios jugosos, definidos y simétricos sin el temido efecto "pico de pato".',
  },
  {
    id: 'blefaroplastia-laser',
    category: 'quirurgico',
    name: 'Blefaroplastia Láser Ambulatoria',
    tagline: 'Mirada Joven sin Bolsas ni Párpados Caídos sin Bisturí Tradicional',
    pricePEN: 3500,
    promoPricePEN: 2890,
    priceUSD: 940,
    promoPriceUSD: 780,
    installments: 12,
    duration: '50 min',
    recovery: '4 - 6 días',
    painLevel: 'Anestesia local tumescente (Cero dolor)',
    image: '/images/clinic/blefaroplastia.webp',
    technology: 'Micro-corte Láser CO2 con Coagulación Instantánea',
    indications: [
      'Exceso de piel flácida en párpado superior que ensombrece la mirada',
      'Bolsas de grasa prominentes en párpado inferior',
      'Aspecto de mirada cansada o envejecida permanente',
    ],
    results: 'Mirada despejada, luminosa y 10 años más joven con cicatriz milimétrica invisible en el pliegue natural.',
  },
  {
    id: 'morpheus8-hifu7d',
    category: 'antiedad',
    name: 'Tensado Ultrasónico HIFU 7D & Morpheus8',
    tagline: 'Lifting Facial & Cuello sin Cirugía con Microagujas de Oro',
    pricePEN: 2200,
    promoPricePEN: 1690,
    priceUSD: 590,
    promoPriceUSD: 450,
    installments: 12,
    duration: '45 min',
    recovery: '24 - 48 horas',
    painLevel: 'Leve / Anestesia tópica',
    image: '/images/clinic/morpheus-lifting.webp',
    technology: 'Radiofrecuencia Bipolar Fraccionada + Ultrasonido Focalizado SMAS',
    indications: [
      'Flacidez en mejillas y papada ("jowls")',
      'Pérdida de firmeza en cuello y escote',
      'Flacidez leve a moderada que no amerita quirófano',
    ],
    results: 'Contracción inmediata de la fascia muscular profunda y producción continua de colágeno durante 6 meses.',
  },
  {
    id: 'botox-preventivo-3zonas',
    category: 'antiedad',
    name: 'Toxina Botulínica Preventiva (Botox Allergan)',
    tagline: 'Frente, Entrecejo y Patas de Gallo con Expresividad 100% Viva',
    pricePEN: 950,
    promoPricePEN: 750,
    priceUSD: 250,
    promoPriceUSD: 200,
    installments: 12,
    duration: '20 min',
    recovery: 'Inmediata',
    painLevel: 'Prácticamente indoloro / Aguja 32G',
    image: '/images/clinic/botox-preventivo.webp',
    technology: 'OnabotulinumtoxinA Original Allergan USA (Frasco sellado)',
    indications: [
      'Arrugas de expresión al sonreír o fruncir el ceño',
      'Líneas horizontales en la frente',
      'Prevención temprana del quiebre dérmico en personas de 24 a 50 años',
    ],
    results: 'Piel lisa y descansada en 72 horas manteniendo toda la mímica y emoción del rostro.',
  },
  {
    id: 'bioestimuladores-radiesse-sculptra',
    category: 'antiedad',
    name: 'Bioestimuladores de Colágeno (Radiesse / Sculptra)',
    tagline: 'Densificación Dérmica Profunda para Rostro, Cuello y Manos',
    pricePEN: 2100,
    promoPricePEN: 1750,
    priceUSD: 560,
    promoPriceUSD: 470,
    installments: 12,
    duration: '35 min',
    recovery: '24 horas',
    painLevel: 'Confortable / Cánula suave',
    image: '/images/clinic/bioestimuladores.webp',
    technology: 'Hidroxiapatita de Calcio (Radiesse Merz) o Ácido Poli-L-Láctico (Sculptra Galderma)',
    indications: [
      'Piel adelgazada, descolgada o con pérdida de densidad',
      'Flacidez en mejillas y líneas de marioneta',
      'Envejecimiento prematuro en cuello y manos',
    ],
    results: 'Efecto lifting progresivo con incremento del 60% en la densidad de colágeno propio a los 60 días.',
  },
  {
    id: 'hydrafacial-medico-deluxe',
    category: 'laser',
    name: 'Hydrafacial Médico Deluxe + Peeling Enzimático',
    tagline: 'Limpieza e Hidratación Profunda con Vórtice de Succión Médica',
    pricePEN: 480,
    promoPricePEN: 350,
    priceUSD: 130,
    promoPriceUSD: 95,
    installments: 12,
    duration: '50 min',
    recovery: 'Inmediata (Efecto Glow para eventos)',
    painLevel: 'Relajante / Placentero',
    image: '/images/clinic/hydrafacial.webp',
    technology: 'Vortex-Fusion Technology + Terapia Fotodinámica LED',
    indications: [
      'Comedones, puntos negros y exceso sebáceo',
      'Piel asfixiada, opaca y deshidratada por el smog urbano',
      'Preparación óptima previa a tratamientos láser o inyectables',
    ],
    results: 'Piel radiante, poros 100% limpios y textura luminosa desde el primer minuto.',
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'ba-01',
    treatmentName: 'Láser CO2 Fraccionado UltraPulse 4D',
    category: 'Dermatología Láser',
    patientAge: '31 años',
    sessions: '2 sesiones espaciadas en 40 días',
    beforeImg: '/images/clinic/ba-piel-antes.webp',
    afterImg: '/images/clinic/ba-piel-despues.webp',
    description: 'Renovación cutánea profunda: eliminación de secuelas de acné en mejillas, cierre de poros dilatados y emparejamiento del tono facial.',
    timeframe: 'Fotografía clínica a los 30 días post-segunda sesión',
  },
  {
    id: 'ba-02',
    treatmentName: 'Rinomodelación Avanzada sin Cirugía',
    category: 'Armonización Facial',
    patientAge: '27 años',
    sessions: '1 sola sesión (20 min)',
    beforeImg: '/images/clinic/ba-perfil-antes.webp',
    afterImg: '/images/clinic/ba-perfil-despues.webp',
    description: 'Rectificación inmediata de giba osteocartilaginosa y rotación armónica del ángulo nasolabial con ácido hialurónico reticulado de alta densidad.',
    timeframe: 'Resultado inmediato obtenido en consultorio',
  },
];

export const CLINIC_BEFORE_AFTER = BEFORE_AFTER_CASES;

export const CLINIC_GUARANTEES = [
  {
    title: 'Insumos 100% Originales & Sellados',
    desc: 'Abrimos el frasco original de Juvederm, Botox o Radiesse frente a ti y te entregamos la tarjeta de lote y trazabilidad con código QR.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Colegiatura & Registro RNE Verificado',
    desc: 'Atención médica exclusiva a cargo del Dr. Adrián Castellanos, garantizando rigor anatómico, trazabilidad de insumos y cero intrusismo.',
    icon: 'Award',
  },
  {
    title: 'Tecnología Láser Aprobada por FDA & CE',
    desc: 'Equipos médicos certificados de origen estadounidense y europeo que protegen la integridad de tu piel sin riesgos de quemadura.',
    icon: 'Sparkles',
  },
  {
    title: 'Hasta 12 Cuotas Fijas Sin Intereses',
    desc: 'Facilidades de pago exclusivas con tarjetas de crédito BCP, BBVA, Interbank, Diners Club y Scotiabank del Perú.',
    icon: 'CreditCard',
  },
];

export const PATIENT_REVIEWS = [
  {
    name: 'Valeria M. Deza',
    age: '31 años',
    treatment: 'Láser CO2 Fraccionado (Cicatrices de Acné)',
    rating: 5,
    comment: 'Llevaba más de 8 años probando cremas y peelings que nunca funcionaron para mis marcas de acné. El Dr. Adrián Castellanos me explicó el procedimiento con total honestidad. A los 5 días de mi primera sesión mi piel parecía otra, suave como porcelana. La atención de su equipo en Miraflores es insuperable.',
    verified: true,
    date: 'Hace 3 semanas',
  },
  {
    name: 'Rodrigo Benavides K.',
    age: '36 años',
    treatment: 'Armonización Mandibular & Rinomodelación',
    rating: 5,
    comment: 'Tenía miedo de que se notara artificial o femenino, pero el resultado fue increíblemente natural. El ángulo de mi mandíbula y el perfil de mi nariz cambiaron por completo en solo 30 minutos sin dolor ni hematomas. Al día siguiente fui a trabajar normal. 100% recomendado.',
    verified: true,
    date: 'Hace 1 mes',
  },
  {
    name: 'Camila Thorne P.',
    age: '29 años',
    treatment: 'Labios Rusos & Baby Botox Preventivo',
    rating: 5,
    comment: 'El mejor en Lima para labios. Me diseñó exactamente la forma que quería sin proyectar hacia adelante. El Botox en la frente me dejó la piel tersa pero puedo sonreír y gesticular perfectamente sin que nadie note qué me hice. Ya tengo mi control programado.',
    verified: true,
    date: 'Hace 2 semanas',
  },
];
