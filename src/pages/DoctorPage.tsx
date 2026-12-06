import React from 'react';
import { ShieldCheck, GraduationCap, CheckCircle2, Calendar, MessageSquare } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const DoctorPage: React.FC = () => {
  const { openBooking, buildWhatsAppUrl } = useClinic();

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F5]">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#1D4D4F] uppercase">
              Dirección Médica Certificada
            </span>
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] tracking-tight">
            Dr. Adrián Castellanos
          </h1>

          <p className="text-[#1D4D4F] text-base font-bold max-w-2xl mx-auto">
            Director Médico · Especialista en Medicina Estética & Dermatología Láser
          </p>

          <div className="flex items-center justify-center gap-4 text-xs font-bold text-slate-700 pt-2">
            <span className="bg-slate-100 px-3 py-1 rounded border border-slate-200">
              CMP 74819 (Colegio Médico del Perú)
            </span>
            <span className="bg-slate-100 px-3 py-1 rounded border border-slate-200">
              RNE 38291 (Registro Nacional de Especialista)
            </span>
          </div>
        </div>
      </section>

      {/* Main Profile & Biography */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            {/* Left Column: Portrait & Key Numbers */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-3 border border-slate-200 rounded-xl">
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-lg bg-slate-100">
                  <img
                    src="/images/clinic/doctor-portrait.webp"
                    alt="Dr. Adrián Castellanos"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="p-4 bg-[#FAF8F5] border-t border-slate-200 rounded-b-lg mt-2 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500">Experiencia Médica:</span>
                    <strong className="text-[#181A1F]">14+ Años Quirúrgicos</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500">Procedimientos Realizados:</span>
                    <strong className="text-[#181A1F]">+12,500 Pacientes</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500">Tasa de Satisfacción:</span>
                    <strong className="text-[#1D4D4F]">99.4% Verificada</strong>
                  </div>
                </div>
              </div>

              {/* Consultation Photo */}
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-16/10">
                <img
                  src="/images/clinic/doctor-consultation.webp"
                  alt="Dr. Castellanos en Consulta Médica"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column: Bio & Credentials */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold text-[#181A1F]">
                  Filosofía Clínica: Natural Precision
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
                  {DOCTOR_PROFILE.bio}
                </p>
              </div>

              {/* Fellowships & Academic Certifications */}
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-[#181A1F] flex items-center gap-2">
                  <GraduationCap className="text-[#1D4D4F] w-5 h-5" />
                  <span>Formación Internacional & Fellowships</span>
                </h3>

                <div className="space-y-2.5">
                  {DOCTOR_PROFILE.fellowships.map((f, i) => (
                    <div key={i} className="flex items-start gap-3 p-3.5 rounded-lg bg-[#FAF8F5] border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800">
                      <CheckCircle2 size={16} className="text-[#1D4D4F] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Clinical Pillars */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-lg font-extrabold text-[#181A1F] flex items-center gap-2">
                  <ShieldCheck className="text-[#1D4D4F] w-5 h-5" />
                  <span>Estándares de Práctica Médica</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-1">
                    <strong className="text-slate-900 block font-bold">Insumos 100% Sellados</strong>
                    <p className="text-slate-600">
                      Cada jeringa de ácido hialurónico se abre frente a ti, entregándote el código QR de trazabilidad de lote.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-1">
                    <strong className="text-slate-900 block font-bold">Bioseguridad Sanitaria</strong>
                    <p className="text-slate-600">
                      Salas quirúrgicas ambulatorias equipadas bajo normas estrictas de asepsia y desinfección médica.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-1">
                    <strong className="text-slate-900 block font-bold">Cero Rostros Exagerados</strong>
                    <p className="text-slate-600">
                      Respeto estricto por la anatomía individual para devolver volumen sin cambiar jamás la identidad del paciente.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-1">
                    <strong className="text-slate-900 block font-bold">12 Cuotas Sin Intereses</strong>
                    <p className="text-slate-600">
                      Facilidades de pago transparentes con tarjetas BCP, BBVA, Interbank y Scotiabank del Perú.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => openBooking('Consulta Privada con Dr. Adrián Castellanos')}
                  className="py-3.5 px-6 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar size={14} />
                  <span>Agendar Cita con el Dr. Castellanos</span>
                </button>

                <a
                  href={buildWhatsAppUrl('Hola Dr. Adrián Castellanos, deseo agendar una consulta médica de valoración.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-6 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 text-center"
                >
                  <MessageSquare size={14} />
                  <span>WhatsApp Directo del Consultorio</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
