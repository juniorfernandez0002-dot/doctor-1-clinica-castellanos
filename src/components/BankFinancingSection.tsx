import React, { useState } from 'react';
import { CheckCircle2, Calculator, ArrowRight } from 'lucide-react';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

const BANK_LOGOS = [
  { name: 'BCP', src: '/images/brands/bcp-card.png', cuotas: 'Hasta 12 Cuotas 0%' },
  { name: 'BBVA', src: '/images/brands/bbva-card.webp', cuotas: 'Hasta 12 Cuotas 0%' },
  { name: 'Interbank', src: '/images/brands/interbank-card.webp', cuotas: 'Hasta 12 Cuotas 0%' },
  { name: 'Diners Club', src: '/images/brands/diners-card.png', cuotas: 'Hasta 12 Cuotas 0%' },
  { name: 'Scotiabank', src: '/images/brands/scotiabank-card.png', cuotas: 'Hasta 12 Cuotas 0%' },
  { name: 'American Express', src: '/images/brands/amex-wide.svg', cuotas: 'Hasta 12 Cuotas 0%' },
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
    <section id="cuotas" className="py-22 bg-gradient-to-b from-[#F0FDF4] via-[#F0FDFA] to-[#F8FAFC] border-b border-teal-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Fresh Medical Celeste/Verde Accent */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
              Facilidades de Pago en Lima
            </span>
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2942] leading-tight">
            Hasta 12 Cuotas Sin Intereses
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Realiza tu procedimiento médico o tratamiento láser dividiendo el costo en cuotas mensuales fijas,
            sin comisiones ocultas ni intereses bancarios adicionales.
          </p>
        </div>

        {/* Bank Logos Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {BANK_LOGOS.map((bank, index) => (
            <div
              key={index}
              className="bg-[#0F2942] border border-teal-800/70 rounded-lg p-3.5 flex flex-col items-center justify-center gap-2 text-center hover:border-teal-400 transition-colors"
            >
              <div className="h-8 flex items-center justify-center">
                <img
                  src={bank.src}
                  alt={bank.name}
                  className="max-h-7 max-w-[85px] object-contain brightness-100"
                />
              </div>
              <span className="text-[10px] font-bold text-[#2DD4BF] uppercase tracking-wide">
                {bank.cuotas}
              </span>
            </div>
          ))}
        </div>

        {/* Interactive Payment Calculator in Celeste/Verde Container */}
        <div className="bg-gradient-to-br from-white via-teal-50/40 to-emerald-50/60 rounded-xl border-2 border-teal-300 p-6 sm:p-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
          {/* Left: Input Selection */}
          <div className="md:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
              <div className="w-6 h-6 rounded bg-teal-100 text-[#0D9488] flex items-center justify-center">
                <Calculator size={14} />
              </div>
              <span>Simulador de Cuotas Mensuales 0%</span>
            </div>

            <div>
              <label htmlFor="calculator-treatment" className="text-xs font-bold text-slate-800 block mb-1.5">
                Selecciona tu Tratamiento:
              </label>
              <select
                id="calculator-treatment"
                value={selectedTreatmentId}
                onChange={(e) => setSelectedTreatmentId(e.target.value)}
                className="w-full bg-white border border-teal-200 rounded-md px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0D9488]"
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
              <span className="text-xs font-bold text-slate-800 block mb-1.5">
                Número de Cuotas Sin Intereses:
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 9, 12].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSelectedInstallments(num)}
                    className={`py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                      selectedInstallments === num
                        ? 'bg-[#0F2942] text-white border-[#0F2942]'
                        : 'bg-white text-slate-700 border-teal-200 hover:border-teal-400'
                    }`}
                  >
                    {num} Cuotas
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600 pt-3 border-t border-teal-200/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-[#0D9488] shrink-0" />
                <span>0% intereses reales pagando con tarjeta de crédito en consultorio.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-[#0D9488] shrink-0" />
                <span>Aprobación inmediata al momento de tu cita en Miraflores o San Isidro.</span>
              </div>
            </div>
          </div>

          {/* Right: Calculation Result Card */}
          <div className="md:col-span-5 bg-[#0F2942] text-white p-6 sm:p-7 rounded-xl border border-teal-800 text-center space-y-4">
            <div className="inline-block bg-teal-500/20 text-[#2DD4BF] text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
              Tasa de Interés: 0% TCEA
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block">
                Cuota Mensual Fija
              </span>
              <div className="num-tabular text-3xl sm:text-4xl font-extrabold text-white mt-1">
                {formatPrice(monthlyPEN, monthlyUSD)}
                <span className="text-xs font-medium text-teal-200 block mt-0.5">
                  al mes en {selectedInstallments} cuotas sin intereses
                </span>
              </div>
            </div>

            <div className="py-2.5 border-y border-slate-700 text-xs text-slate-300 flex justify-between">
              <span>Monto Total del Procedimiento:</span>
              <strong className="text-white font-extrabold">{formatPrice(pricePEN, priceUSD)}</strong>
            </div>

            <button
              type="button"
              onClick={() =>
                openBooking(
                  `${treatment.name} — Financiado en ${selectedInstallments} cuotas de ${formatPrice(monthlyPEN, monthlyUSD)}`
                )
              }
              className="w-full py-3 bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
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
