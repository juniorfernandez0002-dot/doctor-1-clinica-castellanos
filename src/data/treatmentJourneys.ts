export interface PatientStory {
  name: string;
  age: string;
  motive: string;
  diagnosis: string;
  protocol: string;
  quote: string;
  timeframe: string;
}

export interface EvolutionPhase {
  phase: string;
  timing: string;
  title: string;
  detail: string;
  image: string;
}

export interface TreatmentFaq {
  q: string;
  a: string;
}

export interface TreatmentJourney {
  patientStory: PatientStory;
  evolutionPhases: EvolutionPhase[];
  faqs: TreatmentFaq[];
}

export const TREATMENT_JOURNEYS: Record<string, TreatmentJourney> = {
  'laser-co2-ultrapulse': {
    patientStory: {
      name: 'Valeria M. Deza',
      age: '31 años',
      motive: 'Secuelas de acné en mejillas y poros dilatados por más de 8 años sin respuesta a peelings tópicos.',
      diagnosis: 'Cicatrices atróficas mixtas (boxcar y rolling) de grado moderado con fotodaño superficial.',
      protocol: '2 sesiones de Láser CO2 Fraccionado UltraPulse 4D espaciadas en 40 días + fototerapia LED.',
      quote:
        'Llevaba más de 8 años probando cremas y peelings que nunca funcionaron para mis marcas de acné. A los 5 días de mi primera sesión mi piel parecía otra, suave como porcelana.',
      timeframe: 'Evaluación fotográfica a los 30 días post-segunda sesión',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Diagnóstico',
        title: 'Mapeo Dérmico y Anestesia Tópica',
        detail: 'Evaluación de profundidad de cicatrices con luz clínica y aplicación de anestesia tópica por 30 minutos.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 35 · Láser FDA',
        title: 'Aplicación Fraccionada UltraPulse',
        detail: 'Barrido digital preciso sobre mejillas y zonas afectadas respetando puentes de piel sana para rápida regeneración.',
        image: '/images/clinic/laser-co2.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Días 1 a 5 · Renovación',
        title: 'Micro-costra y Recambio Epidérmico',
        detail: 'Enrojecimiento controlado tipo bronceado los primeros 2 días y descamación fina progresiva con crema reparadora.',
        image: '/images/clinic/hydrafacial.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 30 · Resultado',
        title: 'Piel Lisa y Colágeno Nuevo',
        detail: 'Cierre visible de poros, atenuación marcada de secuelas y tono cutáneo uniforme verificado en control médico.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Duele la sesión de Láser CO2 Fraccionado?',
        a: 'No. Aplicamos anestesia tópica de grado médico 30 minutos antes y trabajamos con aire frío continuo, por lo que solo sientes una ligera tibieza tolerable.',
      },
      {
        q: '¿Cuántos días debo quedarme en casa?',
        a: 'Entre 4 y 5 días mientras ocurre el recambio superficial de la piel. Desde el día 6 puedes usar bloqueador con color y retomar tu rutina social normal.',
      },
      {
        q: '¿Cuándo se ven los resultados definitivos?',
        a: 'Desde el día 10 ya notas una piel más lisa y luminosa; la síntesis de colágeno nuevo continúa mejorando la textura hasta los 90 días.',
      },
    ],
  },
  'rinomodelacion-avanzada': {
    patientStory: {
      name: 'Camila S. Paredes',
      age: '27 años',
      motive: 'Incomodidad con la giba dorsal en fotografías de perfil y punta nasal ligeramente caída al sonreír.',
      diagnosis: 'Giba osteocartilaginosa leve-moderada con ángulo nasolabial cerrado (< 90°), apta para perfilado no quirúrgico.',
      protocol: 'Rinomodelación médica con 0.8 ml de Ácido Hialurónico de alta cohesividad en micro-depósitos profundos.',
      quote:
        'Tenía pavor de entrar a quirófano y usar férulas semanas enteras. En 20 minutos vi mi perfil recto en el espejo sin dolor ni moretones, y al día siguiente trabajé normal.',
      timeframe: 'Resultado inmediato en consultorio · Control a los 14 días',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Perfilometría',
        title: 'Análisis de Perfil y Ángulo Nasal',
        detail: 'Medición anatómica del dorso, raíz y punta nasal frente a espejo clínico y registro fotográfico estandarizado.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 10 · Trazabilidad',
        title: 'Apertura de Jeringa Sellada DIGEMID',
        detail: 'Desprecintado del vial original de Juvederm / Restylane frente al paciente con entrega de sticker de lote.',
        image: '/images/clinic/proceso-insumos.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Minuto 15 · Procedimiento',
        title: 'Modelado Preciso en 20 Minutos',
        detail: 'Micro-inyección supraperióstica indolora que rectifica el caballete y proyecta suavemente la punta nasal.',
        image: '/images/clinic/rinomodelacion.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 14 · Control Médico',
        title: 'Perfil Armónico y Retorno Inmediato',
        detail: 'Sin férulas ni reposo obligatorio. Revisión médica a las 2 semanas para confirmar integración y simetría final.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto dura el efecto de la rinomodelación?',
        a: 'Entre 14 y 18 meses utilizando ácido hialurónico reticulado de alta densidad (Juvederm Volux o Restylane Lyft), siendo completamente biocompatible y reabsorbible.',
      },
      {
        q: '¿Se ve artificial o ensancha la nariz?',
        a: 'No. Al proyectar el dorso y elevar ligeramente la punta en el eje central, el efecto óptico hace que la nariz luzca más fina, recta y estilizada.',
      },
      {
        q: '¿Puedo usar lentes o hacer deporte después?',
        a: 'Recomendamos evitar lentes pesados sobre el puente nasal y ejercicio intenso solo durante las primeras 48 horas mientras el gel se asienta en plano profundo.',
      },
    ],
  },
  'armonizacion-full-face': {
    patientStory: {
      name: 'Rodrigo Benavides K.',
      age: '36 años',
      motive: 'Falta de definición en el reborde mandibular y mentón retraído que acentuaba el aspecto de papada.',
      diagnosis: 'Déficit estructural en tercio inferior con pérdida de ángulo goniaco y proyección mentoniana.',
      protocol: 'Protocolo MD Codes™ con 3 ml de ácido hialurónico estructural mediante micro-cánula atraumática.',
      quote:
        'Tenía miedo de que se notara artificial, pero el ángulo de mi mandíbula cambió por completo en 40 minutos sin dolor ni hematomas. Al día siguiente fui a trabajar normal.',
      timeframe: 'Resultado inmediato · Revisión de simetría al día 15',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Diseño 3D',
        title: 'Marcación de Vectores y Proporción',
        detail: 'Evaluación de los tres tercios faciales para equilibrar pómulos, mentón y ángulo mandibular sin masculinizar ni exagerar.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 15 · Insumos',
        title: 'Verificación de Lotes Allergan',
        detail: 'Preparación de micro-cánulas romas 25G que minimizan hematomas y apertura de cajas selladas en tu presencia.',
        image: '/images/clinic/proceso-insumos.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Minuto 25 · Escultura',
        title: 'Definición Mandibular & Mentón',
        detail: 'Reposicionamiento estructural en plano profundo que tensa la línea mandibular y estiliza el perfil completo.',
        image: '/images/clinic/armonizacion-facial.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 15 · Integración',
        title: 'Contorno Natural en Movimiento',
        detail: 'Desinflamación total a las 72 horas y control fotográfico al día 15 confirmando armonía al hablar y sonreír.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Cuántos mililitros necesito para notar un cambio real?',
        a: 'Depende de tu estructura ósea, pero en la valoración médica definimos el plan exacto (habitualmente entre 2 y 4 ml) buscando un cambio natural y proporcionado.',
      },
      {
        q: '¿Salen muchos moretones con la armonización?',
        a: 'Al trabajar con micro-cánulas atraumáticas de punta roma en lugar de múltiples punciones con aguja, el riesgo de hematomas es mínimo.',
      },
      {
        q: '¿Es reversible en caso no me sienta cómodo?',
        a: 'Sí. Al usar exclusivamente ácido hialurónico médico certificado, es 100% biocompatible y reversible mediante hialuronidasa si fuese necesario.',
      },
    ],
  },
  'labios-rusos-volume': {
    patientStory: {
      name: 'Camila Thorne P.',
      age: '29 años',
      motive: 'Labio superior delgado y asimetría leve en el arco de cupido, buscando altura sin proyección hacia adelante.',
      diagnosis: 'Hipoplasia labial leve con deshidratación mucosa y pérdida de definición del borde bermellón.',
      protocol: 'Técnica Russian Lips vertical con 1 ml de Juvederm Volbella / Ultra XC y anestesia dental/tópica.',
      quote:
        'Me diseñó exactamente la forma que quería sin proyectar hacia adelante. Quedaron hidratados, definidos y súper naturales desde la primera semana.',
      timeframe: 'Inflamación mínima 48 h · Forma definitiva al día 10',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Diseño',
        title: 'Simetría del Arco de Cupido',
        detail: 'Medición de proporción 1:1.6 entre labio superior e inferior y bloqueo anestésico confortable.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 15 · Producto',
        title: 'Hialurónico Ultra-Suave Sellado',
        detail: 'Apertura de jeringa específica para mucosa labial que aporta hidratación sedosa sin bultos ni migración.',
        image: '/images/clinic/proceso-insumos.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Minuto 25 · Técnica Vertical',
        title: 'Eversión Vertical sin Pico de Pato',
        detail: 'Micro-depósitos verticales que elevan la altura del labio manteniendo el perfil plano y elegante.',
        image: '/images/clinic/labios-rusos.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 10 · Resultado',
        title: 'Labios Hidratados y Definidos',
        detail: 'Bajada completa de la inflamación leve inicial y control médico de bordes e hidratación.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Quedarán muy hinchados los primeros días?',
        a: 'Los primeros 2 días hay una inflamación leve y normal por la técnica vertical; al día 4 baja casi por completo y al día 10 ves el resultado final.',
      },
      {
        q: '¿Se sienten duros al besar o hablar?',
        a: 'No. Empleamos geles blandos específicos para labios (Volbella / Kysse) que se integran con tu tejido manteniendo tacto 100% natural.',
      },
      {
        q: '¿Cuánto dura el diseño de labios rusos?',
        a: 'De 9 a 12 meses dependiendo del metabolismo de cada paciente.',
      },
    ],
  },
  'blefaroplastia-laser': {
    patientStory: {
      name: 'Patricia R. Mendoza',
      age: '48 años',
      motive: 'Exceso de piel en párpado superior y bolsas inferiores que daban aspecto de cansancio permanente.',
      diagnosis: 'Dermatocalasia palpebral superior bilateral + pseudoherniación grasa inferior leve-moderada.',
      protocol: 'Blefaroplastia láser ambulatoria bajo anestesia local tumescente con micro-corte CO2.',
      quote:
        'Recuperé mi mirada de hace 10 años sin pasar por anestesia general ni cicatrices visibles. A la semana ya estaba saliendo con mis lentes oscuros.',
      timeframe: 'Retiro de micro-puntos día 6 · Resultado limpio día 21',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Marcación',
        title: 'Diseño Milimétrico del Pliegue',
        detail: 'Evaluación ocular y marcación exacta del excedente cutáneo en posición sentada para simetría perfecta.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 20 · Suite Láser',
        title: 'Micro-corte Láser sin Sangrado',
        detail: 'El haz láser CO2 corta y coagula simultáneamente, reduciendo drásticamente hematomas e inflamación.',
        image: '/images/clinic/blefaroplastia.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Días 1 a 6 · Reposo',
        title: 'Cuidados con Frío Local y Retiro',
        detail: 'Reposo relativo en casa con compresas frías; retiro rápido e indoloro de sutura intradérmica al sexto día.',
        image: '/images/clinic/clinic-interior.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 21 · Mirada Despejada',
        title: 'Cicatriz Oculta en Pliegue Natural',
        detail: 'Mirada abierta, fresca y rejuvenecida sin alterar la forma natural de tus ojos.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Requiere hospitalización o anestesia general?',
        a: 'No. Es 100% ambulatoria con anestesia local indolora; sales caminando el mismo día tras 50 minutos de procedimiento.',
      },
      {
        q: '¿Se nota la cicatriz después de sanar?',
        a: 'Queda oculta justo dentro del pliegue natural del párpado superior, haciéndose prácticamente imperceptible a las pocas semanas.',
      },
      {
        q: '¿Es un resultado definitivo?',
        a: 'Sí, la piel y grasa retiradas no vuelven a formarse, logrando un rejuvenecimiento duradero de 8 a 12 años.',
      },
    ],
  },
  'morpheus8-hifu7d': {
    patientStory: {
      name: 'Luciana V. Chávez',
      age: '41 años',
      motive: 'Inicio de flacidez en línea mandibular y mejillas sin querer someterse a lifting quirúrgico.',
      diagnosis: 'Laxitud dérmica y del sistema musculoaponeurótico (SMAS) grado I-II en tercio medio e inferior.',
      protocol: 'Sesión combinada de Morpheus8 (microagujas de oro RF) + HIFU 7D en planos profundos.',
      quote:
        'A partir de la tercera semana sentí la piel del cuello y mandíbula mucho más pegada y firme. Nadie nota que me hice algo, solo me dicen que me veo descansada.',
      timeframe: 'Tensado inicial día 7 · Pico de colágeno día 60',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Diagnóstico',
        title: 'Evaluación de Grosor Dérmico',
        detail: 'Mapeo de zonas con flacidez en mejillas, papada y cuello, seguido de anestesia tópica de alta potencia.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 25 · Cabezal Estéril',
        title: 'Cabezal de Microagujas de Oro Nuevo',
        detail: 'Uso de cartucho individual desechable abierto frente a ti para máxima bioseguridad y precisión energética.',
        image: '/images/clinic/proceso-insumos.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Minuto 35 · Remodelación',
        title: 'Radiofrecuencia Fraccionada Profunda',
        detail: 'Contracción térmica controlada de las fibras de colágeno a 2–4 mm de profundidad en una sola sesión.',
        image: '/images/clinic/morpheus-lifting.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 60 · Neocolagénesis',
        title: 'Óvalo Facial Más Firme y Definido',
        detail: 'Eritema leve solo 24 horas y producción progresiva de colágeno y elastina durante los siguientes 3 meses.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Cuántas sesiones de Morpheus8 se recomiendan?',
        a: 'Dependiendo del grado de flacidez, entre 1 y 3 sesiones espaciadas cada 4 a 6 semanas.',
      },
      {
        q: '¿Deja costras o incapacidad laboral?',
        a: 'No. Solo queda un enrojecimiento leve similar a haber tomado sol durante 24 horas; al día siguiente puedes maquillarte y trabajar.',
      },
      {
        q: '¿Se puede combinar con Radiesse o Sculptra?',
        a: 'Sí, de hecho combinar Morpheus8 con bioestimuladores potencia hasta en un 40% la firmeza y calidad de la piel.',
      },
    ],
  },
  'botox-preventivo-3zonas': {
    patientStory: {
      name: 'Andrea G. Salazar',
      age: '33 años',
      motive: 'Líneas marcadas en el entrecejo y frente que daban expresión de enojo incluso en reposo.',
      diagnosis: 'Hiperactividad muscular dinámica en complejo glabelar, frontal y orbicular de los ojos.',
      protocol: 'Toxina Botulínica Allergan (50U) con técnica Baby Botox preservando movimiento natural.',
      quote:
        'Me dejó la piel tersa pero puedo sonreír y gesticular perfectamente sin que nadie note qué me hice. Ya tengo mi control programado.',
      timeframe: 'Inicio de efecto día 3 · Resultado pleno día 14',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Gesticulación',
        title: 'Mapeo Dinámico de Músculos',
        detail: 'Evaluación en movimiento (fruncir, sonreír, elevar cejas) para ubicar exactamente los puntos de aplicación.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 10 · Vial Original',
        title: 'Frasco Allergan Sellado Frente a Ti',
        detail: 'Reconstitución estéril en frío verificando fecha de caducidad y registro sanitario oficial.',
        image: '/images/clinic/proceso-insumos.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Minuto 15 · Micro-aguja 32G',
        title: 'Aplicación Rápida e Indolora',
        detail: 'Micro-punciones de 10 minutos con la aguja más fina del mercado, sin anestesia ni marcas visibles.',
        image: '/images/clinic/botox-preventivo.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 14 · Control Gratuito',
        title: 'Mirada Descansada y Expresión Viva',
        detail: 'Revisión médica al día 14 incluida sin costo para realizar micro-retoques si hiciera falta.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Voy a quedar sin expresión o con cara congelada?',
        a: 'Jamás. Dosificamos unidades personalizadas según la fuerza de tus músculos para suavizar el quiebre de la piel sin apagar tu sonrisa ni tus gestos.',
      },
      {
        q: '¿Cuándo empieza a verse el efecto?',
        a: 'Comienza a notarse entre el tercer y quinto día, alcanzando su efecto óptimo al día 14.',
      },
      {
        q: '¿Cuánto dura y qué pasa cuando pasa el efecto?',
        a: 'Dura entre 4 y 6 meses. Cuando se reabsorbe de forma natural, tus músculos recuperan su movilidad previa sin efecto rebote.',
      },
    ],
  },
  'bioestimuladores-radiesse-sculptra': {
    patientStory: {
      name: 'Marcela F. Ugarte',
      age: '44 años',
      motive: 'Sensación de piel más delgada en mejillas y surcos marcados sin querer ganar volumen artificial.',
      diagnosis: 'Pérdida de densidad dérmica y colágeno tipo I/III asociada a la edad en tercio medio e inferior.',
      protocol: '1 vial de Radiesse / Sculptra aplicado en abanico subdérmico con micro-cánula en 35 minutos.',
      quote:
        'Buscaba algo que mejorara mi propia piel sin rellenarme la cara. A los dos meses sentí mis mejillas firmes, gruesas y luminosas.',
      timeframe: 'Efecto tensor progresivo de 30 a 90 días',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Valoración',
        title: 'Evaluación de Calidad Dérmica',
        detail: 'Selección personalizada entre Hidroxiapatita de Calcio (Radiesse) o Ácido Poli-L-Láctico (Sculptra) según tu piel.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 15 · Bioestimulación',
        title: 'Preparación de Vial Certificado',
        detail: 'Dilución médica exacta con lidocaína para un procedimiento confortable y apertura del envase sellado.',
        image: '/images/clinic/bioestimuladores.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Minuto 25 · Micro-cánula',
        title: 'Aplicación Subdérmica en Vectores',
        detail: 'Distribución homogénea en mejillas y línea mandibular creando un andamiaje interno de colágeno propio.',
        image: '/images/clinic/proceso-insumos.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Día 60 · Colágeno Propio',
        title: 'Piel Más Densa por 18 Meses',
        detail: 'Incremento clínico de elasticidad y firmeza sin cambiar tus facciones naturales.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia con el ácido hialurónico?',
        a: 'El hialurónico proyecta o hidrata de forma inmediata; el bioestimulador despierta tus fibroblastos para fabricar tu propio colágeno y elastina durante meses.',
      },
      {
        q: '¿Cuántas sesiones necesito?',
        a: 'Generalmente 1 a 2 sesiones iniciales al año, con mantenimiento anual de 1 sesión.',
      },
      {
        q: '¿Puedo volver al trabajo el mismo día?',
        a: 'Sí, solo debes evitar ejercicio intenso y sauna por 24 horas.',
      },
    ],
  },
  'hydrafacial-medico-deluxe': {
    patientStory: {
      name: 'Sofía L. Ramírez',
      age: '26 años',
      motive: 'Poros obstruidos, brillo excesivo en zona T y piel apagada antes de un evento importante.',
      diagnosis: 'Hiperseborrea leve con comedones abiertos en nariz/mentón y deshidratación superficial.',
      protocol: 'Hydrafacial Médico 4 pasos + Peeling enzimático suave + Terapia LED azul/roja.',
      quote:
        'Salí de la consulta con la piel limpia, sin puntos negros y cero rojez. El maquillaje al día siguiente me duró impecable toda la noche.',
      timeframe: 'Efecto Glow inmediato · Duración de 3 a 4 semanas',
    },
    evolutionPhases: [
      {
        phase: 'Fase 01',
        timing: 'Minuto 0 · Diagnóstico',
        title: 'Evaluación de Poros y Sensibilidad',
        detail: 'Análisis de nivel de hidratación y sebo para elegir el booster de antioxidantes y ácidos exacto para tu piel.',
        image: '/images/clinic/proceso-valoracion.webp',
      },
      {
        phase: 'Fase 02',
        timing: 'Minuto 15 · Vortex-Fusion',
        title: 'Limpieza e Hidrodermoabrasión',
        detail: 'Extracción indolora de impurezas y puntos negros mediante punta espiral al vacío sin lastimar la piel.',
        image: '/images/clinic/hydrafacial.webp',
      },
      {
        phase: 'Fase 03',
        timing: 'Minuto 35 · Infusión LED',
        title: 'Sueros Médicos y Luz LED',
        detail: 'Infiltración de ácido hialurónico, péptidos y antioxidantes sellada con fototerapia LED calmante.',
        image: '/images/clinic/clinic-interior.webp',
      },
      {
        phase: 'Fase 04',
        timing: 'Inmediato · Efecto Glow',
        title: 'Piel Luminosa al Salir',
        detail: 'Sin descamación ni tiempo de baja: rostro fresco, hidratado y listo para cualquier evento el mismo día.',
        image: '/images/clinic/proceso-seguimiento.webp',
      },
    ],
    faqs: [
      {
        q: '¿Puedo hacérmelo el mismo día de un evento o boda?',
        a: 'Sí, o 24 horas antes. No deja marcas ni enrojecimiento y aporta luminosidad inmediata.',
      },
      {
        q: '¿Es apto para piel sensible o con rosácea leve?',
        a: 'Totalmente, regulamos la succión y seleccionamos sueros calmantes libres de irritantes.',
      },
      {
        q: '¿Cada cuánto se recomienda realizarlo?',
        a: 'Una vez al mes para mantener poros limpios y potenciar la absorción de tu rutina diaria.',
      },
    ],
  },
};
