import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Search, Calendar } from 'lucide-react';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

type CategoryFilter = 'all' | 'laser' | 'armonizacion' | 'antiedad';

export const TratamientosPage: React.FC = () => {
  const { formatPrice, openBooking } = useClinic();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = CLINIC_TREATMENTS.filter((t) => {
    const matchesCategory = filter === 'all' || t.category === filter;
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.technology.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20 bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
              Catálogo Clínico Oficial
            </span>
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] tracking-tight">
            Tratamientos Médicos & Dermatología Láser
          </h1>

          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Procedimientos realizados personalmente por el Dr. Adrián Castellanos en salas autorizadas.
            Insumos sellados con código de lote y facilidades de pago en 12 cuotas sin intereses.
          </p>

          {/* Search Bar & Filters */}
          <div className="max-w-2xl mx-auto pt-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar tratamiento (ej. acné, rinomodelación, botox, láser...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0F2942]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-4 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                  filter === 'all'
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                Todos los Procedimientos ({CLINIC_TREATMENTS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('laser')}
                className={`px-4 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                  filter === 'laser'
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                Dermatología Láser
              </button>
              <button
                type="button"
                onClick={() => setFilter('armonizacion')}
                className={`px-4 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                  filter === 'armonizacion'
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                Armonización Facial
              </button>
              <button
                type="button"
                onClick={() => setFilter('antiedad')}
                className={`px-4 py-2 text-xs font-bold rounded-md border transition-colors cursor-pointer ${
                  filter === 'antiedad'
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                Rejuvenecimiento & Antiedad
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of All Treatments */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((treatment) => {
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
                className="bg-white rounded-lg border border-slate-200 hover:border-[#0F2942] transition-colors flex flex-col justify-between overflow-hidden text-left"
              >
                <div>
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                    <img
                      src={treatment.image}
                      alt={treatment.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-103"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded text-[10px] font-bold tracking-wider text-slate-800 uppercase border border-slate-200">
                      {treatment.category === 'laser'
                        ? 'Láser Médico'
                        : treatment.category === 'armonizacion'
                        ? 'Armonización'
                        : 'Anti-edad'}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#0F2942] leading-snug">
                        {treatment.name}
                      </h3>
                      <p className="text-xs text-[#0D9488] font-bold mt-1">
                        {treatment.tagline}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-3 px-3 bg-[#F8FAFC] rounded border border-slate-200 text-center text-xs">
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

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                        Indicaciones Principales:
                      </span>
                      {treatment.indications.slice(0, 3).map((ind, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <Check size={13} className="text-[#0D9488] shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-4">
                  <div className="pt-4 border-t border-slate-200 flex items-end justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="num-tabular text-2xl font-extrabold text-[#0F2942]">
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

                    <span className="text-[10px] font-bold text-[#0D9488] uppercase tracking-wider">
                      BCP · BBVA
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={`/tratamiento/${treatment.id}`}
                      className="py-2.5 px-3 border border-slate-300 hover:border-[#0F2942] text-slate-800 hover:text-[#0F2942] text-xs font-bold uppercase tracking-wider rounded-md transition-colors text-center"
                    >
                      Ver Ficha Técnica
                    </Link>

                    <button
                      type="button"
                      onClick={() => openBooking(`Tratamiento: ${treatment.name}`)}
                      className="py-2.5 px-3 bg-[#0F2942] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5"
                    >
                      <Calendar size={13} />
                      <span>Agendar</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
