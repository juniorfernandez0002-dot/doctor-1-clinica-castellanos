import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileText } from 'lucide-react';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

type CategoryFilter = 'all' | 'laser' | 'armonizacion' | 'antiedad';

export const ServicesShowcase: React.FC = () => {
  const { formatPrice, openBooking } = useClinic();
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const filteredTreatments = CLINIC_TREATMENTS.filter((t) => {
    if (filter === 'all') return true;
    return t.category === filter;
  });

  return (
    <section id="servicios" className="py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-[#8F7657]"></span>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8F7657] uppercase">
              Catálogo de Procedimientos Médicos
            </span>
            <span className="w-6 h-px bg-[#8F7657]"></span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#121316] leading-tight">
            Tratamientos de Precisión Médica & Dermatología Láser
          </h2>

          <p className="text-[#585A60] text-sm sm:text-base leading-relaxed">
            Procedimientos ejecutados personalmente por el Dr. Adrián Castellanos en suites quirúrgicas autorizadas,
            con insumos originales sellados abiertos en su presencia y financiamiento en 12 cuotas sin intereses.
          </p>

          {/* Filter Pills (Flat, hairline border) */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#121316] text-white border-[#121316]'
                  : 'bg-white text-[#585A60] border-[#E8E4DD] hover:border-[#121316]'
              }`}
            >
              Todos los Tratamientos ({CLINIC_TREATMENTS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('laser')}
              className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                filter === 'laser'
                  ? 'bg-[#121316] text-white border-[#121316]'
                  : 'bg-white text-[#585A60] border-[#E8E4DD] hover:border-[#121316]'
              }`}
            >
              Dermatología Láser CO2 & Fotona
            </button>
            <button
              type="button"
              onClick={() => setFilter('armonizacion')}
              className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                filter === 'armonizacion'
                  ? 'bg-[#121316] text-white border-[#121316]'
                  : 'bg-white text-[#585A60] border-[#E8E4DD] hover:border-[#121316]'
              }`}
            >
              Armonización Facial & Rinomodelación
            </button>
            <button
              type="button"
              onClick={() => setFilter('antiedad')}
              className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                filter === 'antiedad'
                  ? 'bg-[#121316] text-white border-[#121316]'
                  : 'bg-white text-[#585A60] border-[#E8E4DD] hover:border-[#121316]'
              }`}
            >
              Bioestimulación & Rejuvenecimiento
            </button>
          </div>
        </div>

        {/* Treatment Cards Grid (Flat white surface on warm ivory canvas, hairline borders, zero shadows) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreatments.map((treatment) => {
            const pricePEN = treatment.promoPricePEN || treatment.pricePEN;
            const regularPEN = treatment.pricePEN;
            const priceUSD = treatment.promoPriceUSD || treatment.priceUSD;
            const regularUSD = treatment.priceUSD;
            const installments = treatment.installments || 12;
            const installmentPEN = Math.round(pricePEN / installments);
            const installmentUSD = Math.round(priceUSD / installments);

            return (
              <div
                key={treatment.id}
                className="bg-white rounded-lg border border-slate-200 hover:border-[#181A1F] transition-colors flex flex-col justify-between overflow-hidden text-left"
              >
                <div>
                  {/* Image Container with Flat Hairline Header (Clickable to Treatment Detail) */}
                  <Link
                    to={`/tratamiento/${treatment.id}`}
                    className="block relative aspect-16/10 w-full overflow-hidden bg-slate-100 border-b border-slate-200 group"
                  >
                    <img
                      src={treatment.image}
                      alt={treatment.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-103"
                    />
                    {/* Category Label */}
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded text-[10px] font-bold tracking-wider text-slate-800 uppercase border border-slate-200">
                      {treatment.category === 'laser' ? 'Láser Médico' : treatment.category === 'armonizacion' ? 'Armonización' : treatment.category === 'quirurgico' ? 'Quirúrgico' : 'Anti-edad'}
                    </div>
                  </Link>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <Link to={`/tratamiento/${treatment.id}`} className="hover:text-[#1D4D4F] transition-colors">
                        <h3 className="text-lg font-extrabold text-[#181A1F] leading-snug">
                          {treatment.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-[#1D4D4F] font-bold mt-1">
                        {treatment.tagline}
                      </p>
                    </div>

                    {/* Clinical Specs Row */}
                    <div className="grid grid-cols-3 gap-2 py-3 px-3 bg-[#FAF8F5] rounded border border-slate-200 text-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                          Duración
                        </span>
                        <span className="font-extrabold text-slate-800 mt-0.5 block">
                          {treatment.duration}
                        </span>
                      </div>
                      <div className="border-x border-slate-200">
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                          Reposo
                        </span>
                        <span className="font-extrabold text-slate-800 mt-0.5 block truncate px-1">
                          {treatment.recovery}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                          Anestesia
                        </span>
                        <span className="font-extrabold text-slate-800 mt-0.5 block truncate px-1">
                          Tópica
                        </span>
                      </div>
                    </div>

                    {/* Indications List */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                        Indicaciones Principales:
                      </span>
                      {treatment.indications.slice(0, 3).map((ind, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <Check size={13} className="text-[#1D4D4F] shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Pricing & CTA */}
                <div className="p-6 pt-0 space-y-4">
                  <div className="pt-4 border-t border-slate-200 flex items-end justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="num-tabular text-2xl font-extrabold text-[#181A1F]">
                          {formatPrice(pricePEN, priceUSD)}
                        </span>
                        {treatment.promoPricePEN && (
                          <span className="text-xs text-slate-400 line-through">
                            {formatPrice(regularPEN, regularUSD)}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-600 block mt-0.5">
                        o <strong>{installments} cuotas sin intereses</strong> de {formatPrice(installmentPEN, installmentUSD)}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold text-[#1D4D4F] uppercase tracking-wider">
                      BCP · BBVA
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to={`/tratamiento/${treatment.id}`}
                      className="py-3 bg-white hover:bg-slate-50 text-[#181A1F] border border-slate-300 text-xs font-bold uppercase tracking-wider rounded-md transition-colors flex items-center justify-center gap-1.5"
                    >
                      <FileText size={13} />
                      <span>Ver ficha</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => openBooking(`Tratamiento: ${treatment.name}`)}
                      className="py-3 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>Agendar</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
