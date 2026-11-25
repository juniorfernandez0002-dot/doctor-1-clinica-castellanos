import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogoCastellanos } from './BrandLogoCastellanos';
import { DOCTOR_PROFILE, CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { LibroReclamacionesModal } from './LibroReclamacionesModal';
import { ShieldCheck, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const { openBooking, buildWhatsAppUrl } = useClinic();
  const [isLibroOpen, setIsLibroOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#0B132B] text-white pt-16 pb-12 border-t border-slate-800 relative overflow-hidden text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Level 1: Institutional Medical Header Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <BrandLogoCastellanos className="w-11 h-11 shrink-0" light size={44} />
                <div>
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight block text-white">
                    CLÍNICA CASTELLANOS
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488] block">
                    Medicina Estética & Dermatología Láser · Dr. Adrián Castellanos
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1 max-w-xl">
                <p className="flex items-center gap-2 font-bold text-white">
                  <ShieldCheck size={14} className="text-[#0D9488]" />
                  <span>Establecimiento de Salud Especializado en Lima</span>
                </p>
                <p className="text-slate-400">
                  Dirección Médica: <strong>Dr. Adrián Castellanos</strong> (CMP 74819 · RNE 38291).
                </p>
                <p className="text-slate-400">
                  Razón Social: <strong>Inversiones Médicas Castellanos S.A.C.</strong> · RUC: <strong>20608945123</strong>.
                </p>
              </div>

              <p className="text-xs text-slate-400 max-w-xl leading-relaxed font-normal">
                Centro médico autorizado en Miraflores y San Isidro. Todos los procedimientos con inyectables
                (Juvederm, Restylane, Radiesse, Botox) se realizan exclusivamente con insumos sellados abiertos
                en presencia del paciente, con código QR y constancia de trazabilidad oficial de lote DIGEMID.
              </p>

              {/* Official Social Networks Strip */}
              <div className="pt-1 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-400 font-bold mr-1">Canales Oficiales:</span>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700/80 transition-colors"
                  aria-label="Instagram Oficial de Clínica Castellanos"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>Instagram</span>
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700/80 transition-colors"
                  aria-label="Facebook Oficial de Clínica Castellanos"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
                  </svg>
                  <span>Facebook</span>
                </a>

                {/* TikTok */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700/80 transition-colors"
                  aria-label="TikTok Oficial de Clínica Castellanos"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                  <span>TikTok</span>
                </a>

                {/* WhatsApp */}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#16A34A]/25 hover:bg-[#16A34A]/40 text-emerald-300 hover:text-white text-xs font-semibold border border-emerald-500/40 transition-colors"
                  aria-label="WhatsApp Oficial de la Clínica"
                >
                  <span>WhatsApp: {DOCTOR_PROFILE.phone}</span>
                </a>
              </div>
            </div>

            {/* Right: Quick Action Contact Box */}
            <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488] block">
                  Central de Citas & Consultas
                </span>
                <h4 className="text-base font-extrabold text-white mt-0.5">
                  Atención Médica Presencial en Lima
                </h4>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <Phone size={14} className="text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Miraflores:</strong> {DOCTOR_PROFILE.phone}
                    <span className="text-[10px] text-slate-400 block">Torre Médica Piso 10 (Frente al Parque Kennedy)</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Phone size={14} className="text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">San Isidro:</strong> {DOCTOR_PROFILE.phoneAlt}
                    <span className="text-[10px] text-slate-400 block">Av. Conquistadores 850 (Valet parking)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-[#0D9488] shrink-0" />
                  <span>{DOCTOR_PROFILE.email}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#0D9488] shrink-0" />
                  <span>{DOCTOR_PROFILE.hours}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBooking('Consulta General desde Footer')}
                className="w-full py-3 px-5 rounded-md bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold uppercase tracking-wider transition-colors text-center cursor-pointer"
              >
                Agendar Cita de Valoración Médica
              </button>
            </div>
          </div>

          {/* Level 2: 5 Structured Columns (Specialties, Treatments, Patient Info, Locations, Libro de Reclamaciones) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 py-4 text-xs">
            {/* Column 1: Especialidades */}
            <div className="space-y-3">
              <h5 className="font-extrabold uppercase tracking-wider text-white text-sm border-b border-slate-800 pb-2">
                Especialidades
              </h5>
              <ul className="space-y-2 text-slate-300 font-medium">
                <li>
                  <Link to="/especialidades#dermatologia-laser" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]"></span>
                    <span>Dermatología Láser</span>
                  </Link>
                </li>
                <li>
                  <Link to="/especialidades#armonizacion-facial" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]"></span>
                    <span>Armonización Facial 3D</span>
                  </Link>
                </li>
                <li>
                  <Link to="/especialidades#rejuvenecimiento" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]"></span>
                    <span>Rejuvenecimiento Dérmico</span>
                  </Link>
                </li>
                <li>
                  <Link to="/especialidades#armonizacion-facial" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]"></span>
                    <span>Perfilado Nasal sin Cirugía</span>
                  </Link>
                </li>
                <li>
                  <Link to="/especialidades#rejuvenecimiento" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]"></span>
                    <span>Tensado SMAS Morpheus8</span>
                  </Link>
                </li>
                <li>
                  <Link to="/especialidades" className="text-teal-400 font-bold hover:underline block pt-1">
                    Ver todas las áreas →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Tratamientos */}
            <div className="space-y-3">
              <h5 className="font-extrabold uppercase tracking-wider text-white text-sm border-b border-slate-800 pb-2">
                Tratamientos Top
              </h5>
              <ul className="space-y-2 text-slate-300 font-medium">
                <li>
                  <Link to="/tratamiento/laser-co2-ultrapulse" className="hover:text-white transition-colors">
                    Láser CO2 Fraccionado
                  </Link>
                </li>
                <li>
                  <Link to="/tratamiento/rinomodelacion-avanzada" className="hover:text-white transition-colors">
                    Rinomodelación en 20 Min
                  </Link>
                </li>
                <li>
                  <Link to="/tratamiento/armonizacion-full-face" className="hover:text-white transition-colors">
                    Armonización Full Face
                  </Link>
                </li>
                <li>
                  <Link to="/tratamiento/labios-rusos-volume" className="hover:text-white transition-colors">
                    Técnica Rusa de Labios
                  </Link>
                </li>
                <li>
                  <Link to="/tratamiento/morpheus8-hifu7d" className="hover:text-white transition-colors">
                    Morpheus8 & HIFU 7D
                  </Link>
                </li>
                <li>
                  <Link to="/tratamiento/botox-preventivo-3zonas" className="hover:text-white transition-colors">
                    Botox Preventivo 3 Zonas
                  </Link>
                </li>
                <li>
                  <Link to="/tratamientos" className="text-teal-400 font-bold hover:underline block pt-1">
                    Ver todos ({CLINIC_TREATMENTS.length}) →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Información al Paciente */}
            <div className="space-y-3">
              <h5 className="font-extrabold uppercase tracking-wider text-white text-sm border-b border-slate-800 pb-2">
                Para Pacientes
              </h5>
              <ul className="space-y-2 text-slate-300 font-medium">
                <li>
                  <Link to="/antes-y-despues" className="hover:text-white transition-colors">
                    Casos de Antes y Después
                  </Link>
                </li>
                <li>
                  <Link to="/dr-adrian-castellanos" className="hover:text-white transition-colors">
                    Perfil del Dr. Castellanos
                  </Link>
                </li>
                <li>
                  <Link to="/financiamiento" className="hover:text-white transition-colors">
                    Simulador 12 Cuotas 0%
                  </Link>
                </li>
                <li>
                  <Link to="/sedes" className="hover:text-white transition-colors">
                    Sedes y Cómo Llegar
                  </Link>
                </li>
                <li>
                  <span className="text-slate-400 block">
                    Protocolo de Insumos Sellados
                  </span>
                </li>
                <li>
                  <span className="text-slate-400 block">
                    Consentimiento Informado
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 4: Sedes & Horarios */}
            <div className="space-y-3">
              <h5 className="font-extrabold uppercase tracking-wider text-white text-sm border-b border-slate-800 pb-2">
                Sedes en Lima
              </h5>
              <div className="space-y-3 text-slate-300">
                <div>
                  <Link to="/sedes#miraflores" className="text-white hover:text-teal-300 font-bold block">
                    Miraflores (Piso 10) →
                  </Link>
                  <p className="text-slate-400 text-[11px] mt-0.5">{DOCTOR_PROFILE.addressMiraflores}</p>
                  <span className="text-slate-400 text-[11px] block">Ref: Frente al Parque Kennedy</span>
                  <span className="text-[#0D9488] font-bold block mt-0.5">Tel: {DOCTOR_PROFILE.phone}</span>
                </div>

                <div className="pt-1 border-t border-slate-800/80">
                  <Link to="/sedes#san-isidro" className="text-white hover:text-teal-300 font-bold block">
                    San Isidro (El Golf) →
                  </Link>
                  <p className="text-slate-400 text-[11px] mt-0.5">{DOCTOR_PROFILE.addressSanIsidro}</p>
                  <span className="text-slate-400 text-[11px] block">Ref: Zona Golf Conquistadores</span>
                  <span className="text-[#0D9488] font-bold block mt-0.5">Tel: {DOCTOR_PROFILE.phoneAlt}</span>
                </div>
              </div>
            </div>

            {/* Column 5: Transparencia & Libro de Reclamaciones */}
            <div className="space-y-3">
              <h5 className="font-extrabold uppercase tracking-wider text-white text-sm border-b border-slate-800 pb-2">
                Transparencia & Legal
              </h5>

              {/* Libro de Reclamaciones Banner */}
              <div
                onClick={() => setIsLibroOpen(true)}
                className="p-3 rounded-lg bg-white/95 text-slate-900 border-2 border-slate-300 hover:border-[#0D9488] transition-all cursor-pointer space-y-2 group"
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/brands/libro-reclamaciones.webp"
                    alt="Libro de Reclamaciones Oficial Perú"
                    className="h-9 object-contain shrink-0"
                  />
                  <div>
                    <strong className="text-[11px] font-extrabold block text-slate-900 group-hover:text-[#0D9488] leading-tight">
                      Libro de Reclamaciones
                    </strong>
                    <span className="text-[9px] text-slate-500 font-semibold block">
                      Ley N° 29571 · INDECOPI
                    </span>
                  </div>
                </div>

                <div className="pt-1.5 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-600 font-bold">
                  <span>Hoja Virtual Oficial</span>
                  <span className="text-[#0D9488] group-hover:underline">Registrar →</span>
                </div>
              </div>

              <div className="space-y-1 text-[11px] text-slate-400 pt-1">
                <span className="block font-bold text-white">Inversiones Médicas Castellanos S.A.C.</span>
                <span className="block">RUC: 20608945123</span>
                <span className="block text-slate-400">Atención médica bajo previa reserva</span>
              </div>
            </div>
          </div>

          {/* Level 3: Accreditations, Regulatory Seals & Payment Methods Bar */}
          <div className="pt-6 pb-6 border-t border-b border-slate-800 space-y-4">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-slate-400">
              {/* Payment Methods */}
              <div className="flex items-center gap-3 flex-wrap justify-center lg:justify-start">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                  Medios de Pago:
                </span>
                <img src="/images/brands/visa.png" alt="Visa" className="h-4 object-contain brightness-95" />
                <img src="/images/brands/mastercard.png" alt="Mastercard" className="h-4 object-contain brightness-95" />
                <img src="/images/brands/amex-wide.svg" alt="American Express" className="h-4 object-contain brightness-95" />
                <img src="/images/brands/diners-seal.png" alt="Diners Club" className="h-4 object-contain brightness-95" />
                <span className="text-slate-600 hidden sm:inline">|</span>
                <span className="text-[10px] text-teal-400 font-bold">
                  Hasta 12 Cuotas Sin Intereses (BCP · BBVA · Interbank · Scotiabank)
                </span>
              </div>

              {/* Accreditations & Registry */}
              <div className="flex items-center gap-3 flex-wrap justify-center text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                  <CheckCircle2 size={13} className="text-[#0D9488]" />
                  <span>CMP 74819 (Colegio Médico)</span>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                  <CheckCircle2 size={13} className="text-[#0D9488]" />
                  <span>RNE 38291 (Especialista)</span>
                </div>

                <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                  <CheckCircle2 size={13} className="text-[#0D9488]" />
                  <span>Insumos DIGEMID</span>
                </div>
              </div>
            </div>
          </div>

          {/* Level 4: Legal Bar & Discreet Agency Credit */}
          <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-slate-400 sm:pr-28">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
              <span>© 2026 CLÍNICA CASTELLANOS · TODOS LOS DERECHOS RESERVADOS</span>
              <span className="hidden sm:inline text-slate-600">·</span>
              <span className="text-slate-500 text-[9.5px] font-sans font-normal tracking-tight">
                Diseñado & Desarrollado por{' '}
                <a
                  href="https://www.myfriendinc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-slate-200 hover:underline transition-colors font-medium"
                >
                  My Friend Inc.
                </a>
              </span>
            </div>

            <div className="flex items-center gap-4 flex-wrap justify-center text-[10px] text-slate-400 pr-2">
              <span className="hover:text-white transition-colors cursor-pointer">Consentimiento Informado</span>
              <span>·</span>
              <span className="hover:text-white transition-colors cursor-pointer">Privacidad de Datos Médicos</span>
              <span>·</span>
              <button
                type="button"
                onClick={() => setIsLibroOpen(true)}
                className="hover:text-white text-teal-400 font-bold transition-colors cursor-pointer"
              >
                Libro de Reclamaciones
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modal for Libro de Reclamaciones */}
      <LibroReclamacionesModal
        isOpen={isLibroOpen}
        onClose={() => setIsLibroOpen(false)}
      />
    </>
  );
};
