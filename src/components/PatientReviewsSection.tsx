import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { PATIENT_REVIEWS } from '../data/clinicData';

export const PatientReviewsSection: React.FC = () => {
  return (
    <section className="py-22 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
              Opiniones de Pacientes Reales
            </span>
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2942] leading-tight">
            La Experiencia en Clínica Castellanos
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Testimonios de pacientes que confiaron en el Dr. Adrián Castellanos para sus tratamientos médicos,
            destacando la naturalidad de los resultados y el trato médico profesional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PATIENT_REVIEWS.map((rev, i) => (
            <div
              key={i}
              className="p-6 rounded-lg bg-white border border-slate-200 text-left space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{rev.date}</span>
                </div>

                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
                  {rev.treatment}
                </span>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-extrabold text-slate-900">
                    {rev.name}
                  </h4>
                  <span className="text-[11px] text-slate-500 font-medium">
                    Paciente · {rev.age}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[#0D9488] bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1 border border-emerald-200">
                  <CheckCircle className="w-3 h-3" /> Verificado
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
