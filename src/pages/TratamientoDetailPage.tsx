import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  Star,
  ChevronDown,
  ClipboardList,
} from 'lucide-react';
import { CLINIC_TREATMENTS, CLINIC_BEFORE_AFTER } from '../data/clinicData';
import { TREATMENT_JOURNEYS } from '../data/treatmentJourneys';
import { useClinic } from '../context/ClinicContext';

export const TratamientoDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { formatPrice, openBooking, buildWhatsAppUrl } = useClinic();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const treatment = CLINIC_TREATMENTS.find((t) => t.id === id) || CLINIC_TREATMENTS[0];
  const journey =
    TREATMENT_JOURNEYS[treatment.id] || TREATMENT_JOURNEYS['laser-co2-ultrapulse'];

  const pricePEN = treatment.promoPricePEN || treatment.pricePEN;
  const regularPEN = treatment.pricePEN;
  const priceUSD = treatment.promoPriceUSD || treatment.priceUSD;
  const regularUSD = treatment.priceUSD;
  const installments = treatment.installments || 12;
  const monthlyPEN = Math.round(pricePEN / installments);
  const monthlyUSD = Math.round(priceUSD / installments);

  const matchingCase =
    treatment.category === 'armonizacion'
      ? CLINIC_BEFORE_AFTER[1] || CLINIC_BEFORE_AFTER[0]
      : CLINIC_BEFORE_AFTER[0];

  const relatedTreatments = CLINIC_TREATMENTS.filter((t) => t.id !== treatment.id).slice(0, 3);

  const handleSliderMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    setSliderPosition(Math.max(5, Math.min(95, (x / rect.width) * 100)));
  };

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F5]">
      {/* Breadcrumb & Navigation */}
      <div className="bg-white border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <Link
            to="/tratamientos"
            className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-[#181A1F] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Volver al Catálogo de Tratamientos</span>
          </Link>

          <Link
            to="/especialidades"
            className="text-[11px] font-semibold text-[#1D4D4F] hover:underline"
          >
            Especialidad:{' '}
            {treatment.category === 'laser'
              ? 'Dermatología Láser'
              : treatment.category === 'armonizacion'
              ? 'Armonización Facial'
              : treatment.category === 'quirurgico'
              ? 'Cirugía Ambulatoria Láser'
              : 'Rejuvenecimiento & Bioestimulación'}
          </Link>
        </div>
      </div>

      {/* 1. Main Content Hero */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
            {/* Left: Image & Fast Clinical Specs */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-4/3 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="w-full h-full object-cover object-[50%_25%]"
                />
                <span className="absolute top-3 left-3 bg-[#181A1F] text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                  Protocolo Médico Certificado
                </span>
              </div>

              {/* Fast Specs Box */}
              <div className="p-5 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-3 text-xs">
                <h4 className="font-extrabold text-[#181A1F] uppercase tracking-wider text-[11px] border-b border-slate-200 pb-2">
                  Ficha Técnica Resumida
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Duración</span>
                    <strong className="text-slate-800 text-sm">{treatment.duration}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Tiempo de Reposo</span>
                    <strong className="text-slate-800 text-sm">{treatment.recovery}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Nivel de Molestia</span>
                    <strong className="text-slate-800 text-sm">{treatment.painLevel}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Tecnología</span>
                    <strong className="text-[#1D4D4F] text-xs block">{treatment.technology}</strong>
                  </div>
                </div>
              </div>

              {/* Trust & Traceability Guarantee */}
              <div className="p-4 rounded-lg bg-[#F3EFE9] border border-[#E5DFD5] text-[#181A1F] space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#1D4D4F]">
                  <ShieldCheck size={15} />
                  <span>Garantía de Trazabilidad DIGEMID</span>
                </div>
                <p className="text-[#4A4E57] leading-relaxed text-[11.5px]">
                  Insumos 100% originales abiertos frente a ti. Incluye registro de lote, valoración médica presencial
                  con el <strong className="text-[#181A1F]">Dr. Adrián Castellanos (CMP 74819)</strong> y control post-procedimiento.
                </p>
              </div>
            </div>

            {/* Right: Detailed Dossier & Conversion */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold text-[#1D4D4F] uppercase tracking-wider block">
                  {treatment.tagline}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#181A1F] mt-1 leading-tight">
                  {treatment.name}
                </h1>
              </div>

              <div className="p-4 rounded-lg bg-[#F3EFE9] border border-[#E5DFD5] text-xs text-[#4A4E57] leading-relaxed space-y-1">
                <strong className="text-[#1D4D4F] block font-bold">Tecnología de Grado Médico:</strong>
                <span>{treatment.technology}</span>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-extrabold text-[#181A1F]">
                  Indicaciones Médicas y Candidatos Ideales
                </h3>
                <div className="space-y-2">
                  {treatment.indications.map((ind, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-[#1D4D4F] shrink-0 mt-0.5" />
                      <span>{ind}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h3 className="text-base font-extrabold text-[#181A1F]">
                  Resultados Clínicos Esperados
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {treatment.results}
                </p>
              </div>

              {/* Pricing & 12 Cuotas 0% Card */}
              <div className="p-6 rounded-xl bg-[#FAF8F5] border border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Inversión del Procedimiento
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="num-tabular text-3xl font-extrabold text-[#181A1F]">
                        {formatPrice(pricePEN, priceUSD)}
                      </span>
                      {treatment.promoPricePEN && (
                        <span className="text-sm text-slate-400 line-through">
                          {formatPrice(regularPEN, regularUSD)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="sm:text-right bg-white p-3 rounded-lg border border-[#DED7CB]">
                    <span className="text-[10px] font-bold text-[#1D4D4F] uppercase tracking-wider block">
                      Facilidad de Pago 0%
                    </span>
                    <span className="text-xs text-slate-800 font-bold block mt-0.5">
                      {installments} cuotas sin intereses de{' '}
                      <strong className="text-[#181A1F] text-sm">
                        {formatPrice(monthlyPEN, monthlyUSD)}
                      </strong>
                    </span>
                    <span className="text-[10px] text-slate-400">Válido con BCP, BBVA, Interbank</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openBooking(`Tratamiento: ${treatment.name}`)}
                    className="py-3.5 px-4 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Calendar size={14} />
                    <span>Agendar Cita de Valoración</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(`Hola Dr. Adrián Castellanos, deseo agendar una valoración médica para: ${treatment.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-4 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 text-center"
                  >
                    <MessageSquare size={14} />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Historia Clínica Documentada */}
      <section className="py-12 bg-[#F3EFE9] text-[#181A1F] border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#1D4D4F] flex items-center gap-1.5">
                <ClipboardList size={14} />
                <span>Historia Clínica Real del Caso</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 text-[#181A1F]">
                Caso Documentado: {journey.patientStory.name} ({journey.patientStory.age})
              </h2>
            </div>
            <span className="px-3 py-1.5 rounded bg-white border border-[#DED7CB] text-xs font-semibold text-[#8A6B3F]">
              {journey.patientStory.timeframe}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl bg-white border border-[#E5DFD5] space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1D4D4F] block">
                01 · Motivo de Consulta
              </span>
              <p className="text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
                {journey.patientStory.motive}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white border border-[#E5DFD5] space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1D4D4F] block">
                02 · Diagnóstico Médico
              </span>
              <p className="text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
                {journey.patientStory.diagnosis}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white border border-[#E5DFD5] space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1D4D4F] block">
                03 · Protocolo Ejecutado
              </span>
              <p className="text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
                {journey.patientStory.protocol}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Evolución Completa en 4 Fases (Proceso, Recuperación y Mejora) */}
      <section className="py-14 bg-[#FAF8F5] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 text-left">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#1D4D4F]">
              Proceso, Recuperación y Mejora
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181A1F] mt-1">
              Evolución completa en 4 fases
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {journey.evolutionPhases.map((step) => (
              <div
                key={step.phase}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-16/10 bg-slate-100 overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover object-[50%_25%]"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-[#181A1F] text-white text-[10px] font-extrabold uppercase tracking-wider">
                    {step.phase}
                  </span>
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1D4D4F] block">
                    {step.timing}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#181A1F] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Before & After Clinical Evidence */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-left">
            <div className="lg:col-span-6">
              <div
                className="relative w-full aspect-4/3 rounded-xl overflow-hidden select-none cursor-ew-resize border border-slate-200 bg-slate-100"
                onMouseMove={(e) => handleSliderMove(e.clientX, e.currentTarget.getBoundingClientRect())}
                onTouchMove={(e) => {
                  if (e.touches.length > 0) {
                    handleSliderMove(e.touches[0].clientX, e.currentTarget.getBoundingClientRect());
                  }
                }}
              >
                <img
                  src={matchingCase.afterImg}
                  alt={`${matchingCase.treatmentName} Después`}
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />
                <span className="absolute top-3 right-3 bg-[#181A1F] text-white text-[10px] font-bold px-2.5 py-1 rounded z-10 uppercase tracking-wider">
                  Después
                </span>

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                >
                  <img
                    src={matchingCase.beforeImg}
                    alt={`${matchingCase.treatmentName} Antes`}
                    className="w-full h-full object-cover object-center pointer-events-none"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded z-10 uppercase tracking-wider">
                    Antes
                  </span>
                </div>

                <div
                  className="absolute inset-y-0 w-0.5 bg-white shadow-md z-20 pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#181A1F] text-white border-2 border-white flex items-center justify-center text-xs font-bold">
                    ↔
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#1D4D4F]">
                Evidencia Clínica Real · Desliza para comparar
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181A1F]">
                {matchingCase.treatmentName}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {matchingCase.description}
              </p>

              <div className="grid grid-cols-2 gap-3 p-4 rounded-lg bg-[#FAF8F5] border border-slate-200 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Protocolo</span>
                  <strong className="text-[#181A1F]">{matchingCase.sessions}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Registro Fotográfico</span>
                  <strong className="text-[#181A1F]">{matchingCase.timeframe}</strong>
                </div>
              </div>

              {/* Matching Patient Review */}
              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-2">
                <div className="flex items-center gap-1 text-[#A68557]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={13} className="fill-[#A68557]" />
                  ))}
                  <span className="text-[11px] font-bold text-slate-700 ml-1.5">
                    Paciente Verificada · {journey.patientStory.name} ({journey.patientStory.age})
                  </span>
                </div>
                <p className="text-xs text-slate-600 italic leading-relaxed">
                  “{journey.patientStory.quote}”
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openBooking(`Valoración por caso clínico: ${treatment.name}`)}
                  className="px-5 py-3 bg-[#1D4D4F] hover:bg-[#163B3D] text-white text-xs font-bold uppercase tracking-wider rounded-md cursor-pointer transition-colors inline-flex items-center gap-2"
                >
                  <Sparkles size={14} />
                  <span>Quiero un resultado similar</span>
                </button>
                <Link
                  to="/antes-y-despues"
                  className="px-5 py-3 border border-slate-300 hover:border-[#181A1F] text-[#181A1F] text-xs font-bold uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
                >
                  <span>Ver más casos reales</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Preguntas Frecuentes del Procedimiento */}
      <section className="py-14 bg-[#FAF8F5] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="mb-6">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#1D4D4F]">
              Resuelve tus Dudas Médicas
            </span>
            <h2 className="text-2xl font-extrabold text-[#181A1F] mt-1">
              Preguntas frecuentes sobre {treatment.name}
            </h2>
          </div>

          <div className="space-y-3">
            {journey.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm font-extrabold text-[#181A1F]">{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[#1D4D4F] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Related Treatments */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-extrabold text-[#181A1F] flex items-center gap-2">
              <Award size={18} className="text-[#1D4D4F]" />
              <span>Otros procedimientos que podrían interesarte</span>
            </h3>
            <Link to="/tratamientos" className="text-xs font-bold text-[#1D4D4F] hover:underline">
              Ver catálogo completo →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTreatments.map((rel) => (
              <Link
                key={rel.id}
                to={`/tratamiento/${rel.id}`}
                className="bg-[#FAF8F5] rounded-xl border border-slate-200 hover:border-[#181A1F] transition-colors overflow-hidden flex flex-col"
              >
                <div className="aspect-16/10 bg-slate-100 overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="w-full h-full object-cover object-[50%_25%]"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h4 className="font-extrabold text-sm text-[#181A1F]">{rel.name}</h4>
                    <p className="text-[11px] text-slate-500 mt-1">{rel.tagline}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#1D4D4F] pt-2">
                    Ver ficha, fases y precios →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
