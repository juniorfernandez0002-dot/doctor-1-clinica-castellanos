import React, { useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { CLINIC_BEFORE_AFTER } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const BeforeAfterInteractive: React.FC = () => {
  const { openBooking } = useClinic();
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const activeCase = CLINIC_BEFORE_AFTER[activeCaseIndex] || CLINIC_BEFORE_AFTER[0];

  const handleSliderMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleSliderMove(e.clientX, rect);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      handleSliderMove(e.touches[0].clientX, rect);
    }
  };

  return (
    <section id="antes-despues" className="py-22 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#1D4D4F] uppercase">
              Evidencia Clínica Real · Casos de Éxito
            </span>
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#181A1F] leading-tight">
            Casos Reales de Antes y Después
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Fotografías estandarizadas tomadas en nuestro consultorio bajo la misma iluminación y ángulo.
            Desliza el cursor sobre la imagen para comparar el resultado antes y después del tratamiento.
          </p>

          {/* Case Selection Tabs (Flat, hairline border) */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {CLINIC_BEFORE_AFTER.map((c, index) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCaseIndex(index);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                  activeCaseIndex === index
                    ? 'bg-[#181A1F] text-white border-[#181A1F]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {c.treatmentName}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF8F5] rounded-lg p-6 sm:p-10 border border-slate-200">
          {/* Interactive Before/After Split Viewer */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              className="relative w-full max-w-lg aspect-4/3 sm:aspect-16/11 rounded-lg overflow-hidden select-none cursor-ew-resize border border-slate-200 bg-white"
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
            >
              {/* After Image (Full background) */}
              <img
                src={activeCase.afterImg}
                alt={`${activeCase.treatmentName} Después`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <span className="absolute top-3 right-3 bg-[#181A1F] text-white text-[10px] font-bold px-2 py-1 rounded z-10 uppercase tracking-wider">
                Después
              </span>

              {/* Before Image (Clipped overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src={activeCase.beforeImg}
                  alt={`${activeCase.treatmentName} Antes`}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <span className="absolute top-3 left-3 bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded z-10 uppercase tracking-wider">
                  Antes
                </span>
              </div>

              {/* Slider Divider Line & Toggle (Zero shadow, flat clean line) */}
              <div
                className="absolute inset-y-0 w-0.5 bg-white z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#181A1F] text-xs font-extrabold">
                  ↔
                </div>
              </div>
            </div>
          </div>

          {/* Case Clinical Dossier */}
          <div className="lg:col-span-5 text-left space-y-5">
            <div>
              <span className="text-[11px] font-bold text-[#1D4D4F] uppercase tracking-wider block">
                Ficha Técnica del Procedimiento
              </span>
              <h3 className="text-2xl font-extrabold text-[#181A1F] mt-1">
                {activeCase.treatmentName}
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {activeCase.description}
            </p>

            <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-200 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Edad del Paciente
                </span>
                <span className="font-bold text-slate-800 mt-0.5 block">
                  {activeCase.patientAge}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Número de Sesiones
                </span>
                <span className="font-bold text-slate-800 mt-0.5 block">
                  {activeCase.sessions}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Tiempo de Evolución
                </span>
                <span className="font-bold text-slate-800 mt-0.5 block">
                  {activeCase.timeframe}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Técnica Utilizada
                </span>
                <span className="font-bold text-[#1D4D4F] mt-0.5 block">
                  100% Sin Cirugía
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => openBooking(`Consulta para valoración de: ${activeCase.treatmentName}`)}
                className="w-full py-3.5 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar size={14} />
                <span>Solicitar Valoración para este Tratamiento</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
