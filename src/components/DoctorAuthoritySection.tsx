import React from 'react';
import { ShieldCheck, Award, GraduationCap, CheckCircle2, Calendar, ArrowRight } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const DoctorAuthoritySection: React.FC = () => {
  const { openBooking } = useClinic();

  return (
    <section id="doctor" className="py-24 bg-[#FAF8F5] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Doctor Image with Consultation Setting */}
          <div className="lg:col-span-5">
            <div className="bg-white p-3 border border-slate-200 rounded-lg">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded bg-slate-100">
                <img
                  src="/images/clinic/doctor-consultation.webp"
                  alt="Dr. Adrián Castellanos en Consulta Médica"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-4 bg-white border-t border-slate-200 mt-2 flex items-center justify-between text-xs">
                <div>
                  <span className="font-extrabold text-[#181A1F] block">
                    Dr. Adrián Castellanos
                  </span>
                  <span className="text-slate-500 font-semibold block">
                    Director Médico
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-[#1D4D4F] block">
                    CMP 74819
                  </span>
                  <span className="text-slate-500 font-semibold block">
                    RNE 38291
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Biography and Credentials */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
                <span className="text-[11px] font-bold tracking-wider text-[#1D4D4F] uppercase">
                  Trayectoria Médica & Certificaciones
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181A1F] leading-tight">
                La Seguridad de Poner tu Rostro en Manos de un Especialista.
              </h2>
            </div>

            <p className="text-slate-600 text-base leading-relaxed">
              El <strong className="text-slate-900 font-bold">Dr. Adrián Castellanos</strong> cuenta con más de 14 años de
              experiencia médica y formación de posgrado en centros de referencia internacional en Barcelona, Milán y Dallas.
              Su enfoque clínico prioriza la salud de la piel y la armonización anatómica natural, evitando resultados artificiales o sobrecorregidos.
            </p>

            {/* 4 Pillars of Medical Practice */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-slate-200 rounded-lg space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#181A1F]">
                  <ShieldCheck size={16} className="text-[#1D4D4F]" />
                  <span>Insumos 100% Sellados</span>
                </div>
                <p className="text-xs text-slate-500">
                  Ácido hialurónico Juvederm y Restylane abiertos en tu presencia con número de lote y registro sanitario verificado.
                </p>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-lg space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#181A1F]">
                  <GraduationCap size={16} className="text-[#1D4D4F]" />
                  <span>Especialista Certificado</span>
                </div>
                <p className="text-xs text-slate-500">
                  Colegiado en el Colegio Médico del Perú con Registro Nacional de Especialista (CMP 74819 · RNE 38291).
                </p>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-lg space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#181A1F]">
                  <Award size={16} className="text-[#1D4D4F]" />
                  <span>Tecnología Láser FDA</span>
                </div>
                <p className="text-xs text-slate-500">
                  Equipamiento de última generación (Láser CO2 UltraPulse y Fotona) con mantenimiento técnico y calibración constante.
                </p>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-lg space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#181A1F]">
                  <CheckCircle2 size={16} className="text-[#1D4D4F]" />
                  <span>Sin Tiempos de Reposo</span>
                </div>
                <p className="text-xs text-slate-500">
                  Técnicas ambulatorias avanzadas que permiten reincorporarte a tus actividades habituales de manera rápida y cómoda.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => openBooking('Consulta con el Dr. Adrián Castellanos')}
                className="px-6 py-3.5 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar size={14} />
                <span>Agendar Consulta con el Especialista</span>
                <ArrowRight size={14} />
              </button>

              <span className="text-xs text-slate-500 text-center sm:text-left">
                Atención personalizada con previa cita
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
