import React from 'react';
import { LocationsSection } from '../components/LocationsSection';

export const SedesPage: React.FC = () => {

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F5]">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#1D4D4F] uppercase">
              Ubicaciones Oficiales en Lima
            </span>
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] tracking-tight">
            Nuestras Sedes: Miraflores & San Isidro
          </h1>

          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Instalaciones médicas privadas equipadas con quirófanos ambulatorios, salas de dermatología láser
            y confortables consultorios para tu valoración médica personalizada.
          </p>
        </div>
      </section>

      {/* Clinic Interior Photo Gallery */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-16/10 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/images/clinic/clinic-interior.webp"
                alt="Instalaciones de Clínica Castellanos Miraflores"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-[#181A1F]/90 text-white text-[11px] font-bold px-3 py-1 rounded">
                Sede Miraflores · Salas Láser de Alta Precisión
              </div>
            </div>

            <div className="relative aspect-16/10 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src="/images/clinic/doctor-consultation.webp"
                alt="Consultorios de Valoración San Isidro"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-[#181A1F]/90 text-white text-[11px] font-bold px-3 py-1 rounded">
                Sede San Isidro · Consultorios Privados de Valoración 3D
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Detailed Cards */}
      <LocationsSection />
    </div>
  );
};
