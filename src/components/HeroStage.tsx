import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  headlineEnd: string;
  subHeadline: string;
  tag: string;
  ctaText: string;
  treatmentName: string;
  leftImg: string;
  rightImg: string;
  link: string;
}

const CAMPAIGN_SLIDES: FlagshipCampaignSlide[] = [
  {
    id: 'laser-co2',
    badge: 'TECNOLOGÍA LÁSER FDA',
    kicker: 'CLÍNICA CASTELLANOS · MIRAFLORES & SAN ISIDRO',
    headlineLead: 'LA CIENCIA DE LA ',
    headlineHighlight: 'BELLEZA NATURAL',
    headlineEnd: '',
    subHeadline:
      'Láser CO2 Fraccionado UltraPulse para secuelas de acné y manchas rebeldes. Resultados médicos profundos dirigidos personalmente por el Dr. Adrián Castellanos.',
    tag: '12 Cuotas Sin Intereses con BCP, BBVA, Interbank y Scotiabank',
    ctaText: 'AGENDAR VALORACIÓN LÁSER',
    treatmentName: 'Láser CO2 Fraccionado UltraPulse',
    leftImg: '/images/clinic/laser-co2.jpg',
    rightImg: '/images/clinic/clinic-interior.jpg',
    link: '/tratamiento/laser-co2-fraccionado',
  },
  {
    id: 'rinomodelacion-3d',
    badge: 'PROCEDIMIENTO EN 20 MINUTOS',
    kicker: 'PERFILADO FACIAL MÉDICO · SIN CIRUGÍA',
    headlineLead: 'RINOMODELACIÓN 3D & ',
    headlineHighlight: 'ARMONÍA FACIAL',
    headlineEnd: '',
    subHeadline:
      'Rectificación de giba y proyección nasal con Ácido Hialurónico de alta cohesividad. Insumos 100% sellados abiertos exclusivamente en tu presencia.',
    tag: 'Sin reposo prolongado · Retorno inmediato a tus actividades',
    ctaText: 'AGENDAR RINOMODELACIÓN',
    treatmentName: 'Rinomodelación Avanzada No Quirúrgica',
    leftImg: '/images/clinic/rinomodelacion.jpg',
    rightImg: '/images/clinic/doctor-consultation.jpg',
    link: '/tratamiento/rinomodelacion-3d',
  },
  {
    id: 'morpheus-lifting',
    badge: 'BIOESTIMULACIÓN TISULAR',
    kicker: 'TENSADO SUBDERMAL · EFECTO LIFTING',
    headlineLead: 'FIRMEZA Y COLÁGENO ',
    headlineHighlight: 'SIN QUIRÓFANO',
    headlineEnd: '',
    subHeadline:
      'Morpheus8 radiofrecuencia combinada con Radiesse y Sculptra. Redensificación dérmica que rejuvenece tu rostro respetando tu fisonomía natural.',
    tag: 'Director Médico: Dr. Adrián Castellanos · CMP 74819 · RNE 38291',
    ctaText: 'AGENDAR VALORACIÓN TISULAR',
    treatmentName: 'Morpheus8 RF Fraccionada & Lifting',
    leftImg: '/images/clinic/armonizacion-facial.jpg',
    rightImg: '/images/clinic/doctor-portrait.jpg',
    link: '/tratamiento/morpheus8-hifu7d',
  },
];

export const HeroStage: React.FC = () => {
  const { openBooking, buildWhatsAppUrl } = useClinic();
  const navigate = useNavigate();

  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Quick booking state
  const [selectedTreatment, setSelectedTreatment] = useState(CLINIC_TREATMENTS[0].name);
  const [selectedSede, setSelectedSede] = useState('Miraflores · Av. José Larco 1020 (Piso 10)');
  const [selectedTurno, setSelectedTurno] = useState('Mañana (9:00 am – 1:00 pm)');

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = CAMPAIGN_SLIDES[slideIdx];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openBooking(selectedTreatment);
  };

  const handleWhatsAppBooking = () => {
    const sedeShort = selectedSede.split('·')[0].trim();
    const url = buildWhatsAppUrl(
      `Hola Dr. Adrián Castellanos, deseo agendar una valoración médica presencial para "${selectedTreatment}" en la sede de ${sedeShort} en turno ${selectedTurno}.`
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="inicio"
      aria-label="Campaña Principal Clínica Castellanos"
      className="relative bg-[#FAF9F7] pb-10 sm:pb-14 pt-17 overflow-hidden text-left"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 1. MONUMENTAL DUAL-PHOTO MEDICAL CAMPAIGN THEATER */}
      <div className="relative h-[480px] sm:h-[530px] lg:h-[560px] w-full overflow-hidden bg-[#071322]">
        {/* Split Photography Layer */}
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
          {/* Left Clinical Frame */}
          <div className="relative overflow-hidden h-full">
            <img
              key={`left-${active.id}`}
              src={active.leftImg}
              alt={active.headlineLead}
              className="w-full h-full object-cover transition-transform duration-1000 scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071322]/92 via-[#071322]/65 to-[#071322]/40" />
          </div>

          {/* Right Clinical Frame */}
          <div className="hidden md:block relative overflow-hidden h-full">
            <img
              key={`right-${active.id}`}
              src={active.rightImg}
              alt={active.kicker}
              className="w-full h-full object-cover transition-transform duration-1000 scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#071322]/90 via-[#071322]/50 to-[#071322]/20" />
          </div>
        </div>

        {/* Diagonal Light Divider Accent on Desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-4 w-8 bg-white/10 -skew-x-12 backdrop-blur-[1px] pointer-events-none"
        />

        {/* Foreground Monumental Copy */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-full flex flex-col justify-center pb-12 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
            {/* Left Bold Title & Category Tag */}
            <div className="lg:col-span-7 space-y-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#0D9488] text-white text-[10px] font-extrabold uppercase tracking-widest shadow-xs">
                <ShieldCheck size={12} />
                <span>{active.badge}</span>
              </span>

              <h1 className="uppercase leading-[0.94] tracking-tight drop-shadow-md">
                <span
                  style={{ color: '#FFFFFF' }}
                  className="block text-3xl sm:text-5xl lg:text-[54px] font-extrabold !text-white"
                >
                  {active.headlineLead}
                </span>
                <span className="block text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#2DD4BF]">
                  {active.headlineHighlight}
                </span>
              </h1>

              <p className="text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-teal-200/90 drop-shadow-xs">
                {active.kicker}
              </p>
            </div>

            {/* Right Promise & Direct Action Group */}
            <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end space-y-4">
              <p className="text-sm sm:text-base lg:text-[17px] text-slate-100 font-medium leading-relaxed max-w-md drop-shadow">
                {active.subHeadline}
              </p>

              <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 text-[11px] font-semibold text-white">
                {active.tag}
              </span>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openBooking(active.treatmentName)}
                  className="px-6 py-3.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Calendar size={14} />
                  <span>{active.ctaText}</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => navigate(active.link)}
                  className="px-5 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-extrabold text-xs uppercase tracking-wider backdrop-blur-xs border border-white/25 transition-colors cursor-pointer"
                >
                  Ver Ficha Médica
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <button
          type="button"
          onClick={() => setSlideIdx((p) => (p - 1 + CAMPAIGN_SLIDES.length) % CAMPAIGN_SLIDES.length)}
          aria-label="Campaña anterior"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white items-center justify-center transition-colors cursor-pointer border border-white/20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setSlideIdx((p) => (p + 1) % CAMPAIGN_SLIDES.length)}
          aria-label="Siguiente campaña"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white items-center justify-center transition-colors cursor-pointer border border-white/20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Carousel Slide Indicators */}
        <div className="absolute bottom-16 sm:bottom-18 inset-x-0 z-20 flex items-center justify-center gap-2">
          {CAMPAIGN_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Ir a ${s.headlineLead}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === slideIdx ? 'w-8 bg-[#2DD4BF]' : 'w-2 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. FLOATING ELEVATED CLINICAL APPOINTMENT BAR (Overlapping Hero Bottom) */}
      <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-12">
        <form
          id="clinical-booking-bar"
          onSubmit={handleBookingSubmit}
          className="bg-white rounded-2xl shadow-[0_16px_45px_rgba(7,19,34,0.14)] border border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-stretch divide-y sm:divide-y-0 lg:divide-x divide-slate-200"
        >
          {/* 1. Tratamiento o Inquietud */}
          <div className="lg:col-span-4 px-4 py-3.5 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#0D9488] shrink-0" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-treatment-choice" className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5">
                Tratamiento o Inquietud
              </label>
              <select
                id="hero-treatment-choice"
                value={selectedTreatment}
                onChange={(e) => setSelectedTreatment(e.target.value)}
                className="w-full text-xs sm:text-sm font-extrabold text-[#071322] bg-transparent focus:outline-none cursor-pointer truncate"
              >
                {CLINIC_TREATMENTS.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
              <span className="text-[10px] text-[#0D9488] font-bold block truncate">
                Tecnología FDA · Insumos Sellados
              </span>
            </div>
          </div>

          {/* 2. Sede de Atención en Lima */}
          <div className="lg:col-span-2 px-3.5 py-3.5 flex items-center gap-2.5">
            <MapPin className="w-5 h-5 text-[#0D9488] shrink-0" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-sede-choice" className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5">
                Sede en Lima
              </label>
              <select
                id="hero-sede-choice"
                value={selectedSede}
                onChange={(e) => setSelectedSede(e.target.value)}
                className="w-full text-xs sm:text-sm font-extrabold text-[#071322] bg-transparent focus:outline-none cursor-pointer truncate"
              >
                <option value="Miraflores · Av. Larco 1020 (Piso 10)">
                  Miraflores
                </option>
                <option value="San Isidro · Av. Conquistadores 450">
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
            <Clock className="w-5 h-5 text-[#0D9488] shrink-0" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-turno-choice" className="block text-[9px] font-extrabold uppercase tracking-wider text-slate-500 mb-0.5">
                Turno
              </label>
              <select
                id="hero-turno-choice"
                value={selectedTurno}
                onChange={(e) => setSelectedTurno(e.target.value)}
                className="w-full text-xs sm:text-sm font-extrabold text-[#071322] bg-transparent focus:outline-none cursor-pointer"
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
              className="w-full h-11 px-4 rounded-xl bg-[#071322] hover:bg-[#0D9488] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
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
        </form>

        {/* Guarantees & Credentials Strip Below Floating Bar */}
        <div className="mt-4 pt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 text-xs text-slate-600 font-medium border-t border-slate-200/80 px-2 items-center">
          <div className="lg:col-span-4 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-300 shrink-0">
              <img
                src="/images/clinic/doctor-portrait.jpg"
                alt="Dr. Adrián Castellanos"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="font-bold text-[#071322] whitespace-nowrap">
              Dr. Adrián Castellanos · CMP 74819 · RNE 38291
            </span>
          </div>

          <div className="lg:col-span-3 flex items-center gap-1.5 truncate">
            <CheckCircle2 size={13} className="text-[#0D9488] shrink-0" />
            <span className="truncate">Insumos 100% Sellados DIGEMID</span>
          </div>

          <div className="lg:col-span-3 flex items-center gap-1.5 truncate">
            <CheckCircle2 size={13} className="text-[#0D9488] shrink-0" />
            <span className="truncate">Hasta 12 Cuotas Sin Intereses</span>
          </div>

          <div className="lg:col-span-2 flex items-center gap-1.5 font-bold text-[#071322] truncate lg:justify-end">
            <span className="truncate">★ 4.9/5 (+12,500 Pacientes)</span>
          </div>
        </div>
      </div>
    </section>
  );
};