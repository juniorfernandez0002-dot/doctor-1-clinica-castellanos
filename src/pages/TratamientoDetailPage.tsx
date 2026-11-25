import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Calendar, MessageSquare } from 'lucide-react';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const TratamientoDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { formatPrice, openBooking, buildWhatsAppUrl } = useClinic();

  const treatment = CLINIC_TREATMENTS.find((t) => t.id === id) || CLINIC_TREATMENTS[0];

  const pricePEN = treatment.promoPricePEN || treatment.pricePEN;
  const regularPEN = treatment.pricePEN;
  const priceUSD = treatment.promoPriceUSD || treatment.priceUSD;
  const regularUSD = treatment.priceUSD;
  const installments = treatment.installments || 12;
  const monthlyPEN = Math.round(pricePEN / installments);
  const monthlyUSD = Math.round(priceUSD / installments);

  return (
    <div className="pt-24 pb-20 bg-[#F8FAFC]">
      {/* Breadcrumb & Navigation */}
      <div className="bg-white border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-slate-500">
          <Link
            to="/tratamientos"
            className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-[#0F2942] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Volver al Catálogo de Tratamientos</span>
          </Link>

          <span className="text-[11px] font-semibold text-[#0D9488]">
            Especialidad: {treatment.category === 'laser' ? 'Dermatología Láser' : treatment.category === 'armonizacion' ? 'Armonización Facial' : 'Rejuvenecimiento'}
          </span>
        </div>
      </div>

      {/* Main Content Hero */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
            {/* Left: Image & Fast Clinical Specs */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-4/3 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Fast Specs Box */}
              <div className="p-5 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-3 text-xs">
                <h4 className="font-extrabold text-[#0F2942] uppercase tracking-wider text-[11px] border-b border-slate-200 pb-2">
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
                    <strong className="text-[#0D9488] text-xs truncate block">{treatment.technology}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Detailed Dossier & Conversion */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold text-[#0D9488] uppercase tracking-wider block">
                  {treatment.tagline}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2942] mt-1 leading-tight">
                  {treatment.name}
                </h1>
              </div>

              <div className="p-4 rounded-lg bg-teal-50/60 border border-teal-200 text-xs text-slate-700 leading-relaxed space-y-1">
                <strong className="text-[#0D9488] block font-bold">Tecnología de Grado Médico:</strong>
                <span>{treatment.technology}</span>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-extrabold text-[#0F2942]">
                  Indicaciones Médicas y Candidatos Ideales
                </h3>
                <div className="space-y-2">
                  {treatment.indications.map((ind, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 size={16} className="text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{ind}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h3 className="text-base font-extrabold text-[#0F2942]">
                  Resultados Clínicos Esperados
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {treatment.results}
                </p>
              </div>

              {/* Pricing & 12 Cuotas 0% Card */}
              <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Inversión del Procedimiento
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="num-tabular text-3xl font-extrabold text-[#0F2942]">
                        {formatPrice(pricePEN, priceUSD)}
                      </span>
                      {treatment.promoPricePEN && (
                        <span className="text-sm text-slate-400 line-through">
                          {formatPrice(regularPEN, regularUSD)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="sm:text-right bg-white p-3 rounded-lg border border-teal-200">
                    <span className="text-[10px] font-bold text-[#0D9488] uppercase tracking-wider block">
                      Facilidad de Pago 0%
                    </span>
                    <span className="text-xs text-slate-800 font-bold block mt-0.5">
                      {installments} cuotas sin intereses de{' '}
                      <strong className="text-[#0F2942] text-sm">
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
                    className="py-3.5 px-4 bg-[#0F2942] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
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
    </div>
  );
};
