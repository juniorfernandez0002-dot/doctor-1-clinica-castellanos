import React, { useState } from 'react';
import { CheckCircle2, Calculator, ArrowRight } from 'lucide-react';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

const BANK_LOGOS = [
  { name: 'BCP', src: '/images/brands/bcp-card.webp', cuotas: 'Hasta 12 Cuotas 0%', isSolidRect: false },
  { name: 'BBVA', src: '/images/brands/bbva-card.webp', cuotas: 'Hasta 12 Cuotas 0%', isSolidRect: false },
  { name: 'Interbank', src: '/images/brands/interbank-card.webp', cuotas: 'Hasta 12 Cuotas 0%', isSolidRect: false },
  { name: 'Diners Club', src: '/images/brands/diners-card.webp', cuotas: 'Hasta 12 Cuotas 0%', isSolidRect: false },
  { name: 'Scotiabank', src: '/images/brands/scotiabank-card.webp', cuotas: 'Hasta 12 Cuotas 0%', isSolidRect: false },
  { name: 'American Express', src: '/images/brands/amex-wide.svg', cuotas: 'Hasta 12 Cuotas 0%', isSolidRect: true },
];

export const BankFinancingSection: React.FC = () => {
  const { formatPrice, openBooking } = useClinic();
  const [selectedTreatmentId, setSelectedTreatmentId] = useState(CLINIC_TREATMENTS[0].id);
  const [selectedInstallments, setSelectedInstallments] = useState(12);

  const treatment = CLINIC_TREATMENTS.find((t) => t.id === selectedTreatmentId) || CLINIC_TREATMENTS[0];
  const pricePEN = treatment.promoPricePEN || treatment.pricePEN;
  const priceUSD = treatment.promoPriceUSD || treatment.priceUSD;
  const monthlyPEN = Math.round(pricePEN / selectedInstallments);
  const monthlyUSD = Math.round(priceUSD / selectedInstallments);

  return (
    <section id="cuotas" className="py-22 bg-[#F3EFE9] border-y border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — Unified Warm Champagne & Obsidian Editorial Hierarchy */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="flex items-center justify-center gap-2.5">
            <span className="w-6 h-px bg-[#A68557]"></span>
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#8A6B3F] uppercase">
              Facilidades de Pago en Lima
            </span>
            <span className="w-6 h-px bg-[#A68557]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#181A1F] leading-tight">
            Hasta 12 Cuotas Sin Intereses
          </h2>

          <p className="text-[#4A4E57] text-sm sm:text-base leading-relaxed">
            Realiza tu procedimiento médico o tratamiento láser dividiendo el costo en cuotas mensuales fijas,
            sin comisiones ocultas ni intereses bancarios adicionales.
          </p>
        </div>

        {/* Bank Logos Strip — Quiet Luxury Alabaster Cards with Monochrome Ink Marks */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-10">
          {BANK_LOGOS.map((bank, index) => (
            <div
              key={index}
              className="bg-white border border-[#E5DFD5] hover:border-[#A68557] rounded-xl px-3.5 py-4 flex flex-col items-center justify-center gap-2.5 text-center shadow-[0_2px_12px_rgba(24,26,31,0.03)] transition-colors"
            >
              <div className="h-8 flex items-center justify-center">
                <img
                  src={bank.src}
                  alt={bank.name}
                  loading="lazy"
                  decoding="async"
                  className={
                    bank.isSolidRect
                      ? 'max-h-7 max-w-[92px] object-contain grayscale contrast-125 opacity-80'
                      : 'max-h-6 max-w-[92px] object-contain brightness-0 opacity-85'
                  }
                />
              </div>
              <span className="text-[10px] font-bold text-[#8A6B3F] uppercase tracking-wider">
                {bank.cuotas}
              </span>
            </div>
          ))}
        </div>

        {/* Interactive Payment Calculator — Crisp Architectural Porcelain Container */}
        <div className="bg-white rounded-2xl border border-[#DED7CB] shadow-[0_18px_45px_rgba(24,26,31,0.06)] p-6 sm:p-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
          {/* Left: Input Selection */}
          <div className="md:col-span-7 space-y-5">
            <div className="flex items-center gap-2.5 text-xs font-extrabold text-[#181A1F] uppercase tracking-wider">
              <div className="w-7 h-7 rounded-lg bg-[#FAF8F5] border border-[#E5DFD5] text-[#8A6B3F] flex items-center justify-center">
                <Calculator size={14} />
              </div>
              <span>Simulador de Cuotas Mensuales 0%</span>
            </div>

            <div>
              <label htmlFor="calculator-treatment" className="text-xs font-bold text-[#181A1F] block mb-1.5">
                Selecciona tu Tratamiento:
              </label>
              <select
                id="calculator-treatment"
                value={selectedTreatmentId}
                onChange={(e) => setSelectedTreatmentId(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#DED7CB] rounded-lg px-3.5 py-2.5 text-xs font-bold text-[#181A1F] focus:outline-none focus:border-[#1D4D4F] transition-colors cursor-pointer"
              >
                {CLINIC_TREATMENTS.map((t) => {
                  const pPEN = t.promoPricePEN || t.pricePEN;
                  const pUSD = t.promoPriceUSD || t.priceUSD;
                  return (
                    <option key={t.id} value={t.id}>
                      {t.name} — {formatPrice(pPEN, pUSD)}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <span className="text-xs font-bold text-[#181A1F] block mb-1.5">
                Número de Cuotas Sin Intereses:
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 9, 12].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSelectedInstallments(num)}
                    className={`py-2.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                      selectedInstallments === num
                        ? 'bg-[#1D4D4F] text-white border-[#1D4D4F] shadow-xs'
                        : 'bg-[#FAF8F5] text-[#4A4E57] border-[#E5DFD5] hover:border-[#A68557] hover:text-[#181A1F]'
                    }`}
                  >
                    {num} Cuotas
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-[#4A4E57] pt-3 border-t border-[#EAE3D7]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-[#1D4D4F] shrink-0" />
                <span>0% intereses reales pagando con tarjeta de crédito en consultorio.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-[#1D4D4F] shrink-0" />
                <span>Aprobación inmediata al momento de tu cita en Miraflores o San Isidro.</span>
              </div>
            </div>
          </div>

          {/* Right: Warm Travertine Editorial Quote Card */}
          <div className="md:col-span-5 bg-[#FAF8F5] text-[#181A1F] p-6 sm:p-7 rounded-xl border border-[#DED7CB] border-t-2 border-t-[#A68557] text-center space-y-4">
            <div className="inline-block bg-white border border-[#E5DFD5] text-[#8A6B3F] text-[10px] font-extrabold px-3 py-1 rounded uppercase tracking-widest">
              Tasa de Interés · 0% TCEA
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#5A5D65] uppercase tracking-widest block">
                Cuota Mensual Fija
              </span>
              <div className="num-tabular text-3xl sm:text-4xl font-extrabold text-[#181A1F] mt-1">
                {formatPrice(monthlyPEN, monthlyUSD)}
                <span className="text-xs font-semibold text-[#1D4D4F] block mt-1">
                  al mes en {selectedInstallments} cuotas sin intereses
                </span>
              </div>
            </div>

            <div className="py-2.5 border-y border-[#E5DFD5] text-xs text-[#4A4E57] flex justify-between items-center">
              <span>Monto Total del Procedimiento:</span>
              <strong className="text-[#181A1F] font-extrabold">{formatPrice(pricePEN, priceUSD)}</strong>
            </div>

            <button
              type="button"
              onClick={() =>
                openBooking(
                  `${treatment.name} — Financiado en ${selectedInstallments} cuotas de ${formatPrice(monthlyPEN, monthlyUSD)}`
                )
              }
              className="w-full py-3.5 bg-[#1D4D4F] hover:bg-[#163B3D] text-white text-xs font-extrabold uppercase tracking-wider rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Agendar con Financiamiento</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
