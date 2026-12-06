import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogoCastellanos } from './BrandLogoCastellanos';
import { DOCTOR_PROFILE, CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { LibroReclamacionesModal } from './LibroReclamacionesModal';
import {
  ShieldCheck,
  Phone,
  Mail,
  Clock,
  Globe,
  MapPin,
  BookOpen,
  Calendar,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { openBooking, buildWhatsAppUrl } = useClinic();
  const [isLibroOpen, setIsLibroOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#F2F2F2] text-[#616161] border-t border-[#E5E5E5] font-microsoft text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
          {/* Top Brand & Verification Strip (Clean Microsoft Enterprise Header) */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#E0E0E0]">
            <div className="flex items-center gap-3">
              <BrandLogoCastellanos className="w-9 h-9 shrink-0" size={36} />
              <div>
                <span className="text-sm font-bold tracking-tight text-[#262626] block">
                  Clínica Castellanos · Medicina Estética &amp; Láser
                </span>
                <span className="text-[11px] text-[#616161] block">
                  Dirección Médica: Dr. Adrián Castellanos (CMP 74819 · RNE 38291) · RUC 20608945123
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                <Calendar size={14} />
                <span>Agendar valoración</span>
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#FAFAFA] text-[#262626] text-xs font-semibold border border-[#D1D1D1] rounded-[2px] transition-colors"
              >
                <Phone size={13} className="text-[#1D4D4F]" />
                <span>WhatsApp {DOCTOR_PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Main 5-Column Microsoft-Style Directory */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-9">
            {/* Col 1: Especialidades */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#262626] mb-3.5">Especialidades</h3>
              <ul className="space-y-2.5 text-[11.5px]">
                <li>
                  <Link to="/especialidades" className="hover:text-[#181A1F] hover:underline">
                    Dermatología Láser FDA
                  </Link>
                </li>
                <li>
                  <Link to="/tratamientos" className="hover:text-[#181A1F] hover:underline">
                    Armonización Facial
                  </Link>
                </li>
                <li>
                  <Link to="/tratamientos" className="hover:text-[#181A1F] hover:underline">
                    Bioestimuladores Tisulares
                  </Link>
                </li>
                <li>
                  <Link to="/antes-y-despues" className="hover:text-[#181A1F] hover:underline">
                    Casos Antes y Después
                  </Link>
                </li>
                <li>
                  <Link to="/dr-adrian-castellanos" className="hover:text-[#181A1F] hover:underline">
                    Dr. Adrián Castellanos
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 2: Tratamientos */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#262626] mb-3.5">Tratamientos</h3>
              <ul className="space-y-2.5 text-[11.5px]">
                {CLINIC_TREATMENTS.slice(0, 5).map((t) => (
                  <li key={t.id}>
                    <Link to={`/tratamiento/${t.id}`} className="hover:text-[#181A1F] hover:underline">
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Seguridad & Trazabilidad */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#262626] mb-3.5">Seguridad Médica</h3>
              <ul className="space-y-2.5 text-[11.5px]">
                <li className="flex items-start gap-1.5">
                  <ShieldCheck size={14} className="text-[#1D4D4F] shrink-0 mt-0.5" />
                  <span>Insumos sellados con lote DIGEMID</span>
                </li>
                <li>
                  <Link to="/financiamiento" className="hover:text-[#181A1F] hover:underline">
                    12 Cuotas Sin Intereses
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsLibroOpen(true)}
                    className="inline-flex items-center gap-1.5 hover:text-[#181A1F] hover:underline cursor-pointer text-left"
                  >
                    <BookOpen size={13} className="shrink-0" />
                    <span>Libro de Reclamaciones</span>
                  </button>
                </li>
                <li>
                  <span className="text-[#616161]">Inversiones Médicas Castellanos S.A.C.</span>
                </li>
              </ul>
            </div>

            {/* Col 4: Sedes Lima */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#262626] mb-3.5">Sedes en Lima</h3>
              <ul className="space-y-2.5 text-[11.5px]">
                <li className="flex items-start gap-1.5">
                  <MapPin size={13} className="text-[#262626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#262626] font-semibold">Miraflores:</strong> Torre Médica, Piso 10
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <MapPin size={13} className="text-[#262626] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#262626] font-semibold">San Isidro:</strong> Av. Conquistadores 850
                  </span>
                </li>
                <li>
                  <Link to="/sedes" className="hover:text-[#181A1F] hover:underline font-semibold text-[#262626]">
                    Ver mapas y estacionamiento
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 5: Contacto & Canales */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#262626] mb-3.5">Atención al Paciente</h3>
              <ul className="space-y-2.5 text-[11.5px]">
                <li className="flex items-center gap-1.5">
                  <Phone size={13} className="text-[#262626] shrink-0" />
                  <a href={`tel:${DOCTOR_PROFILE.phone.replace(/\s+/g, '')}`} className="hover:text-[#181A1F] hover:underline">
                    {DOCTOR_PROFILE.phone}
                  </a>
                </li>
                <li className="flex items-center gap-1.5">
                  <Mail size={13} className="text-[#262626] shrink-0" />
                  <a href={`mailto:${DOCTOR_PROFILE.email}`} className="hover:text-[#181A1F] hover:underline truncate">
                    {DOCTOR_PROFILE.email}
                  </a>
                </li>
                <li className="flex items-start gap-1.5">
                  <Clock size={13} className="text-[#262626] shrink-0 mt-0.5" />
                  <span>Lun – Vie: 9:00 am – 7:30 pm | Sáb: 9:00 am – 2:00 pm</span>
                </li>
                <li className="pt-1 flex items-center gap-3 text-[#262626]">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#1D4D4F]">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-[#1D4D4F]">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
                    </svg>
                  </a>
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:text-[#1D4D4F]">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Microsoft-Style Legal & Locale Utility Bar */}
          <div className="pt-4 border-t border-[#E0E0E0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#616161]">
            <div className="flex items-center gap-2">
              <Globe size={14} className="text-[#262626]" />
              <span>Español (Perú)</span>
              <span className="text-[#C7C7C7]">|</span>
              <span>Registro CMP 74819 · RNE 38291</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <button
                type="button"
                onClick={() => setIsLibroOpen(true)}
                className="hover:text-[#181A1F] hover:underline cursor-pointer"
              >
                Libro de Reclamaciones
              </button>
              <Link to="/financiamiento" className="hover:text-[#181A1F] hover:underline">
                Medios de pago
              </Link>
              <Link to="/sedes" className="hover:text-[#181A1F] hover:underline">
                Sedes Lima
              </Link>
              <span>© {new Date().getFullYear()} Clínica Castellanos</span>
            </div>
          </div>
        </div>
      </footer>

      <LibroReclamacionesModal
        isOpen={isLibroOpen}
        onClose={() => setIsLibroOpen(false)}
      />
    </>
  );
};
