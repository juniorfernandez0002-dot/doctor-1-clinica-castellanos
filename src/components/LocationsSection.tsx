import React from 'react';
import { MapPin, Clock, Car, Phone } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const LocationsSection: React.FC = () => {
  const { openBooking, buildWhatsAppUrl } = useClinic();

  const locations = [
    {
      name: 'Sede Miraflores · Salas Láser & Consultorios',
      address: DOCTOR_PROFILE.addressMiraflores,
      reference: 'Torre Médica Miraflores, Piso 10 (Frente al Parque Kennedy)',
      hours: 'Lunes a Viernes: 9:00 am - 7:30 pm | Sábados: 9:00 am - 2:00 pm',
      phone: DOCTOR_PROFILE.phone,
      parking: 'Estacionamiento subterráneo disponible',
      features: ['Láser CO2 UltraPulse', 'Fotona 4D', 'Morpheus8'],
    },
    {
      name: 'Sede San Isidro · Armonización Facial & Valoración',
      address: DOCTOR_PROFILE.addressSanIsidro,
      reference: 'Av. Conquistadores 850, San Isidro, Lima',
      hours: 'Lunes a Sábados: Previa Cita Médica',
      phone: DOCTOR_PROFILE.phoneAlt,
      parking: 'Estacionamiento y valet parking en puerta',
      features: ['Rinomodelación 3D', 'Ácido Hialurónico', 'Bioestimuladores'],
    },
  ];

  return (
    <section id="sedes" className="py-22 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
              Atención Presencial en Lima
            </span>
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2942] leading-tight">
            Nuestras Sedes en Miraflores y San Isidro
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Instalaciones médicas autorizadas, equipadas con tecnología láser de vanguardia y ambientes confortables
            diseñados para tu privacidad y seguridad sanitaria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((loc, i) => (
            <div
              key={i}
              className="p-8 rounded-lg bg-[#F8FAFC] border border-slate-200 text-left space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#0D9488]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    Sede Oficial · Dr. Adrián Castellanos
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#0F2942] leading-snug">
                  {loc.name}
                </h3>

                <div className="space-y-2 text-xs text-slate-600">
                  <p className="flex items-start gap-2">
                    <strong className="text-slate-900 shrink-0">Dirección:</strong>
                    <span>{loc.address}</span>
                  </p>
                  <p className="text-slate-500 font-medium">{loc.reference}</p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                    <span>{loc.hours}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Car className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>{loc.parking}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                    <span className="font-bold text-slate-800">{loc.phone}</span>
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {loc.features.map((f, j) => (
                    <span
                      key={j}
                      className="px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700 text-[10px] font-bold"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => openBooking(`Cita en ${loc.name}`)}
                  className="py-3 px-3 rounded-md bg-[#0F2942] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-wider transition-colors text-center cursor-pointer"
                >
                  Agendar en esta Sede
                </button>

                <a
                  href={buildWhatsAppUrl(`Hola, deseo consultar disponibilidad y ubicación exacta para la sede ${loc.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-md border border-slate-300 hover:border-slate-800 text-slate-800 text-xs font-bold uppercase tracking-wider transition-colors text-center flex items-center justify-center"
                >
                  WhatsApp Sede
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
