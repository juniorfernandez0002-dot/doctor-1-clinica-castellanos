import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import {
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_TREATMENTS } from '../data/clinicData';

interface FlagshipCampaignSlide {
  id: string;
  badge: string;
  kicker: string;
  headlineLead: string;
  headlineHighlight: string;
  subHeadline: string;
  tag: string;
  ctaText: string;
  treatmentName: string;
  primaryImg: string;
  link: string;
}

const SLIDE_DURATION_MS = 6500;
const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const CAMPAIGN_SLIDES: FlagshipCampaignSlide[] = [
  {
    id: 'laser-co2',
    badge: 'TECNOLOGÍA LÁSER FDA',
    kicker: 'CLÍNICA CASTELLANOS · MIRAFLORES & SAN ISIDRO',
    headlineLead: 'LA CIENCIA DE LA',
    headlineHighlight: 'BELLEZA NATURAL',
    subHeadline:
      'Láser CO2 Fraccionado UltraPulse para secuelas de acné y manchas rebeldes. Resultados médicos profundos dirigidos personalmente por el Dr. Adrián Castellanos.',
    tag: '12 Cuotas Sin Intereses con BCP, BBVA, Interbank y Scotiabank',
    ctaText: 'AGENDAR VALORACIÓN LÁSER',
    treatmentName: 'Láser CO2 Fraccionado UltraPulse 4D',
    primaryImg: '/images/clinic/hero-laser-co2.webp',
    link: '/tratamiento/laser-co2-ultrapulse',
  },
  {
    id: 'rinomodelacion-3d',
    badge: 'PROCEDIMIENTO EN 20 MINUTOS',
    kicker: 'PERFILADO FACIAL MÉDICO · SIN CIRUGÍA',
    headlineLead: 'RINOMODELACIÓN 3D',
    headlineHighlight: 'Y ARMONÍA FACIAL',
    subHeadline:
      'Rectificación de giba y proyección nasal con Ácido Hialurónico de alta cohesividad. Insumos 100% sellados abiertos exclusivamente en tu presencia.',
    tag: 'Sin reposo prolongado · Retorno inmediato a tus actividades',
    ctaText: 'AGENDAR RINOMODELACIÓN',
    treatmentName: 'Rinomodelación Avanzada No Quirúrgica',
    primaryImg: '/images/clinic/hero-rinomodelacion.webp',
    link: '/tratamiento/rinomodelacion-avanzada',
  },
  {
    id: 'morpheus-lifting',
    badge: 'BIOESTIMULACIÓN TISULAR',
    kicker: 'TENSADO SUBDERMAL · EFECTO LIFTING',
    headlineLead: 'FIRMEZA Y COLÁGENO',
    headlineHighlight: 'SIN QUIRÓFANO',
    subHeadline:
      'Morpheus8 radiofrecuencia combinada con Radiesse y Sculptra. Redensificación dérmica que rejuvenece tu rostro respetando tu fisonomía natural.',
    tag: 'Director Médico: Dr. Adrián Castellanos · CMP 74819 · RNE 38291',
    ctaText: 'AGENDAR VALORACIÓN TISULAR',
    treatmentName: 'Tensado Ultrasónico HIFU 7D & Morpheus8',
    primaryImg: '/images/clinic/hero-morpheus8.webp',
    link: '/tratamiento/morpheus8-hifu7d',
  },
];

const slideBackdropVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0.35,
    clipPath: dir >= 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
    scale: 1.09,
    x: dir >= 0 ? 44 : -44,
  }),
  center: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1.01,
    x: 0,
    transition: {
      clipPath: { duration: 0.85, ease: LUXURY_EASE },
      opacity: { duration: 0.55, ease: 'easeOut' },
      scale: { duration: 6.8, ease: 'easeOut' },
      x: { duration: 1.05, ease: LUXURY_EASE },
    },
  },
  exit: (dir: number) => ({
    opacity: 0.25,
    scale: 0.97,
    x: dir >= 0 ? -36 : 36,
    transition: {
      duration: 0.7,
      ease: LUXURY_EASE,
    },
  }),
};

const copyContainerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const maskedLineVariants: Variants = {
  hidden: { y: '115%', opacity: 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.65, ease: LUXURY_EASE },
  },
  exit: {
    y: '-80%',
    opacity: 0,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

const hairlineVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.65, delay: 0.1, ease: LUXURY_EASE },
  },
  exit: {
    scaleX: 0,
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

const copyItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

export const HeroStage: React.FC = () => {
  const { openBooking, buildWhatsAppUrl } = useClinic();
  const navigate = useNavigate();
  const heroStageRef = useRef<HTMLDivElement>(null);

  const [[slideIdx, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const [selectedTreatment, setSelectedTreatment] = useState(CLINIC_TREATMENTS[0].name);
  const [selectedSede, setSelectedSede] = useState('Torre Médica Miraflores, Piso 10');
  const [selectedTurno, setSelectedTurno] = useState('Mañana (9:00 am – 1:00 pm)');

  // Subtle optical parallax on pointer movement and vertical scroll
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, { stiffness: 65, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(rawPointerY, { stiffness: 65, damping: 24, mass: 0.6 });
  const bgShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [14, -14]);
  const bgShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [9, -9]);

  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });
  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideState(([prev]) => [(prev + 1) % CAMPAIGN_SLIDES.length, 1]);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const stepSlide = (delta: number) => {
    setSlideState(([prev]) => [
      (prev + delta + CAMPAIGN_SLIDES.length) % CAMPAIGN_SLIDES.length,
      delta,
    ]);
  };

  const jumpToSlide = (targetIdx: number) => {
    if (targetIdx === slideIdx) return;
    const dir = targetIdx > slideIdx ? 1 : -1;
    setSlideState([targetIdx, dir]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawPointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawPointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  const active = CAMPAIGN_SLIDES[slideIdx];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openBooking(`${selectedTreatment} (${selectedSede} · ${selectedTurno})`);
  };

  const handleWhatsAppBooking = () => {
    const sedeShort = selectedSede.split(',')[0].trim();
    const url = buildWhatsAppUrl(
      `Hola Dr. Adrián Castellanos, deseo agendar una valoración médica presencial para "${selectedTreatment}" en ${sedeShort} en turno ${selectedTurno}.`
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="inicio"
      aria-label="Campaña Principal Clínica Castellanos"
      className="relative bg-[#FAF8F5] pb-10 sm:pb-14 pt-17 overflow-hidden text-left"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. FULL-BLEED KINETIC EDITORIAL HERO */}
      <div
        ref={heroStageRef}
        onMouseMove={handleMouseMove}
        className="relative w-full min-h-[550px] lg:min-h-[620px] bg-[#141619] overflow-hidden flex items-center"
      >
        {/* Parallax Camera Layer holding directional curtain transitions */}
        <motion.div
          style={{ x: bgShiftX, y: bgShiftY }}
          className="absolute -inset-4 pointer-events-none"
        >
          <motion.div style={{ y: scrollParallaxY }} className="relative w-full h-full">
            <AnimatePresence initial={false} custom={direction}>
              <motion.img
                key={active.id}
                custom={direction}
                variants={slideBackdropVariants}
                initial="enter"
                animate="center"
                exit="exit"
                src={active.primaryImg}
                alt={active.treatmentName}
                decoding="async"
                fetchPriority={slideIdx === 0 ? 'high' : 'auto'}
                className="absolute inset-0 w-full h-full object-cover object-[72%_30%] lg:object-center will-change-transform"
              />
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Directional Left Editorial Scrim + subtle vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141619]/92 via-[#141619]/70 to-[#141619]/35 lg:from-[#141619]/90 lg:via-[#141619]/52 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141619]/65 to-transparent"
        />

        {/* Staggered Masked Editorial Typography */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-28">
          <div className="lg:max-w-xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`copy-${active.id}`}
                variants={copyContainerVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="space-y-4"
              >
                <motion.div variants={copyItemVariants} className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#1D4D4F] text-white text-[10px] font-extrabold uppercase tracking-widest shadow-xs">
                    <ShieldCheck size={12} />
                    <span>{active.badge}</span>
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-300">
                    {active.kicker}
                  </span>
                </motion.div>

                {/* Animated Champagne Accent Hairline */}
                <motion.div
                  variants={hairlineVariants}
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-[1.5px] w-20 bg-gradient-to-r from-[#D8B98A] via-[#D8B98A]/60 to-transparent"
                />

                <h1 className="uppercase leading-[0.96] tracking-tight space-y-1">
                  <span className="block overflow-hidden">
                    <motion.span
                      variants={maskedLineVariants}
                      className="block text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white"
                    >
                      {active.headlineLead}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      variants={maskedLineVariants}
                      className="block text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#D8B98A]"
                    >
                      {active.headlineHighlight}
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  variants={copyItemVariants}
                  className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed max-w-lg"
                >
                  {active.subHeadline}
                </motion.p>

                <motion.p
                  variants={copyItemVariants}
                  className="text-xs font-semibold text-[#D8B98A] tracking-wide"
                >
                  {active.tag}
                </motion.p>

                <motion.div variants={copyItemVariants} className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    onClick={() => openBooking(active.treatmentName)}
                    className="group relative overflow-hidden px-6 py-3.5 rounded-md bg-[#1D4D4F] hover:bg-[#163B3D] text-white font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-2 shadow-md"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                    <Calendar size={14} />
                    <span>{active.ctaText}</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    onClick={() => navigate(active.link)}
                    className="px-5 py-3.5 rounded-md bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/35 backdrop-blur-xs transition-colors cursor-pointer"
                  >
                    Ver Ficha Médica
                  </motion.button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Kinetic Carousel Arrow Controls */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.65)' }}
          whileTap={{ scale: 0.94 }}
          onClick={() => stepSlide(-1)}
          aria-label="Campaña anterior"
          className="hidden md:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 text-white items-center justify-center cursor-pointer border border-white/25 backdrop-blur-xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,0,0,0.65)' }}
          whileTap={{ scale: 0.94 }}
          onClick={() => stepSlide(1)}
          aria-label="Siguiente campaña"
          className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 text-white items-center justify-center cursor-pointer border border-white/25 backdrop-blur-xs"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>

        {/* Minimal Hairline Progress Indicators (No Boxes or Tab Pills) */}
        <div className="absolute bottom-14 sm:bottom-16 inset-x-0 z-20 flex items-center justify-center gap-2.5">
          {CAMPAIGN_SLIDES.map((s, idx) => {
            const isActive = idx === slideIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpToSlide(idx)}
                aria-label={`Ir a ${s.headlineLead}`}
                className={`relative h-[3px] rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-12 bg-white/30' : 'w-4 bg-white/30 hover:bg-white/60'
                }`}
              >
                {isActive && !isPaused && (
                  <motion.span
                    key={`progress-${slideIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: '0% 50%' }}
                    className="absolute inset-0 bg-[#D8B98A]"
                  />
                )}
                {isActive && isPaused && (
                  <span className="absolute inset-0 bg-[#D8B98A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. FLOATING ELEVATED CLINICAL APPOINTMENT BAR */}
      <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-12">
        <motion.form
          id="clinical-booking-bar"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: LUXURY_EASE }}
          onSubmit={handleBookingSubmit}
          className="bg-white rounded-2xl shadow-[0_16px_45px_rgba(24,26,31,0.1)] border border-[#E5DFD5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-stretch divide-y sm:divide-y-0 lg:divide-x divide-[#E5DFD5]"
        >
          {/* 1. Tratamiento o Inquietud */}
          <div className="lg:col-span-4 px-4 py-3.5 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#1D4D4F] shrink-0" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-treatment-choice" className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5">
                Tratamiento o Inquietud
              </label>
              <select
                id="hero-treatment-choice"
                value={selectedTreatment}
                onChange={(e) => setSelectedTreatment(e.target.value)}
                className="w-full text-xs sm:text-sm font-extrabold text-[#181A1F] bg-transparent focus:outline-none cursor-pointer truncate"
              >
                {CLINIC_TREATMENTS.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
              <span className="text-[10px] text-[#1D4D4F] font-bold block truncate">
                Tecnología FDA · Insumos Sellados
              </span>
            </div>
          </div>

          {/* 2. Sede de Atención en Lima */}
          <div className="lg:col-span-2 px-3.5 py-3.5 flex items-center gap-2.5">
            <MapPin className="w-5 h-5 text-[#1D4D4F] shrink-0" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-sede-choice" className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5">
                Sede en Lima
              </label>
              <select
                id="hero-sede-choice"
                value={selectedSede}
                onChange={(e) => setSelectedSede(e.target.value)}
                className="w-full text-xs sm:text-sm font-extrabold text-[#181A1F] bg-transparent focus:outline-none cursor-pointer truncate"
              >
                <option value="Torre Médica Miraflores, Piso 10">
                  Miraflores
                </option>
                <option value="Av. Conquistadores 850, San Isidro">
                  San Isidro
                </option>
              </select>
              <span className="text-[10px] text-slate-500 font-medium block truncate">
                Piso 10 / Conquistadores
              </span>
            </div>
          </div>

          {/* 3. Turno Preferido */}
          <div className="lg:col-span-3 px-4 py-3.5 flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#1D4D4F] shrink-0" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-turno-choice" className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5">
                Turno
              </label>
              <select
                id="hero-turno-choice"
                value={selectedTurno}
                onChange={(e) => setSelectedTurno(e.target.value)}
                className="w-full text-xs sm:text-sm font-extrabold text-[#181A1F] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="Mañana (9:00 am – 1:00 pm)">Mañana (9:00 am – 1:00 pm)</option>
                <option value="Tarde (2:00 pm – 7:30 pm)">Tarde (2:00 pm – 7:30 pm)</option>
                <option value="Sábado (9:00 am – 2:00 pm)">Sábado (9:00 am – 2:00 pm)</option>
              </select>
              <span className="text-[10px] text-slate-500 font-medium block truncate">
                Previa cita médica
              </span>
            </div>
          </div>

          {/* 4. Action CTA Button */}
          <div className="lg:col-span-3 p-2 sm:p-2.5 flex flex-col justify-center gap-1.5">
            <button
              type="submit"
              className="w-full h-11 px-4 rounded-xl bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
            >
              <Calendar size={14} />
              <span>Agendar Cita Ahora</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={handleWhatsAppBooking}
              className="text-[10px] font-bold text-[#16A34A] hover:text-[#15803D] flex items-center justify-center gap-1 cursor-pointer transition-colors"
            >
              <MessageSquare size={11} />
              <span>O consultar disponibilidad por WhatsApp →</span>
            </button>
          </div>
        </motion.form>

        {/* Guarantees & Credentials Strip Below Floating Bar */}
        <div className="mt-4 pt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 text-xs text-slate-600 font-medium border-t border-[#E5DFD5] px-2 items-center">
          <div className="lg:col-span-4 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-300 shrink-0">
              <img
                src="/images/clinic/doctor-portrait.webp"
                alt="Dr. Adrián Castellanos"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="font-bold text-[#181A1F] whitespace-nowrap">
              Dr. Adrián Castellanos · CMP 74819 · RNE 38291
            </span>
          </div>

          <div className="lg:col-span-3 flex items-center gap-1.5 truncate">
            <CheckCircle2 size={13} className="text-[#1D4D4F] shrink-0" />
            <span className="truncate">Insumos 100% Sellados DIGEMID</span>
          </div>

          <div className="lg:col-span-3 flex items-center gap-1.5 truncate">
            <CheckCircle2 size={13} className="text-[#1D4D4F] shrink-0" />
            <span className="truncate">Hasta 12 Cuotas Sin Intereses</span>
          </div>

          <div className="lg:col-span-2 flex items-center gap-1.5 font-bold text-[#181A1F] truncate lg:justify-end">
            <span className="truncate">★ 4.9/5 (+12,500 Pacientes)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
