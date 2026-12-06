import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, ChevronDown, ArrowRight, Percent } from 'lucide-react';
import { BrandLogoCastellanos } from './BrandLogoCastellanos';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const Navbar: React.FC = () => {
  const { openBooking } = useClinic();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'especialidades' | 'tratamientos' | 'sedes' | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change or click outside
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/98 backdrop-blur-md border-b border-slate-200 shadow-xs'
          : 'bg-white/92 backdrop-blur-sm border-b border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-17 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
        >
          <BrandLogoCastellanos className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-105" size={34} />
          <div className="leading-tight text-left shrink-0">
            <span className="font-extrabold text-base sm:text-[17px] tracking-tight text-[#181A1F] block">
              CLÍNICA CASTELLANOS
            </span>
            <span className="text-[10px] text-[#1D4D4F] block font-bold uppercase tracking-wider">
              Medicina Estética &amp; Láser
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links with Dropdowns */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-xs font-bold text-slate-700">
          {/* 1. Especialidades Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('especialidades')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              to="/especialidades"
              className={`flex items-center gap-1 py-2 hover:text-[#181A1F] transition-colors whitespace-nowrap ${
                activeDropdown === 'especialidades' || location.pathname.startsWith('/especialidades')
                  ? 'text-[#181A1F]'
                  : ''
              }`}
            >
              <span>Especialidades</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${activeDropdown === 'especialidades' ? 'rotate-180' : ''}`}
              />
            </Link>

            {/* Dropdown Menu */}
            {activeDropdown === 'especialidades' && (
              <div className="absolute top-full left-0 w-80 bg-white rounded-lg border border-slate-200 p-2 shadow-lg text-left animate-in fade-in slide-in-from-top-1 duration-150">
                <Link
                  to="/especialidades#dermatologia-laser"
                  className="p-3 rounded-md hover:bg-[#FAF8F5] block transition-colors group"
                >
                  <strong className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] block">
                    Dermatología Láser Quirúrgica
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Láser CO2 UltraPulse, Fotona 4D para acné y manchas.
                  </span>
                </Link>

                <Link
                  to="/especialidades#armonizacion-facial"
                  className="p-3 rounded-md hover:bg-[#FAF8F5] block transition-colors group"
                >
                  <strong className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] block">
                    Armonización Facial Tridimensional
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Rinomodelación en 20 min, perfilado mandibular y mentón.
                  </span>
                </Link>

                <Link
                  to="/especialidades#rejuvenecimiento"
                  className="p-3 rounded-md hover:bg-[#FAF8F5] block transition-colors group"
                >
                  <strong className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] block">
                    Rejuvenecimiento & Antiedad
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Toxina botulínica, Morpheus8 y bioestimuladores de colágeno.
                  </span>
                </Link>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    to="/especialidades"
                    className="p-2 rounded text-[11px] font-bold text-[#1D4D4F] hover:bg-[#FAF8F5] flex items-center justify-between transition-colors"
                  >
                    <span>Ver todas las especialidades</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. Tratamientos Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('tratamientos')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              to="/tratamientos"
              className={`flex items-center gap-1 py-2 hover:text-[#181A1F] transition-colors whitespace-nowrap ${
                activeDropdown === 'tratamientos' || location.pathname.startsWith('/tratamiento')
                  ? 'text-[#181A1F]'
                  : ''
              }`}
            >
              <span>Tratamientos</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${activeDropdown === 'tratamientos' ? 'rotate-180' : ''}`}
              />
            </Link>

            {/* Dropdown Menu */}
            {activeDropdown === 'tratamientos' && (
              <div className="absolute top-full left-0 w-96 bg-white rounded-lg border border-slate-200 p-3 shadow-lg text-left animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="grid grid-cols-2 gap-1.5 pb-2">
                  {CLINIC_TREATMENTS.slice(0, 6).map((t) => (
                    <Link
                      key={t.id}
                      to={`/tratamiento/${t.id}`}
                      className="p-2.5 rounded-md hover:bg-[#FAF8F5] block transition-colors group"
                    >
                      <strong className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] block truncate">
                        {t.name}
                      </strong>
                      <span className="text-[10px] text-slate-500 block truncate mt-0.5">
                        {t.duration} · {t.recovery}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    to="/tratamientos"
                    className="p-2 rounded text-[11px] font-bold text-[#1D4D4F] hover:bg-[#FAF8F5] flex items-center justify-between transition-colors"
                  >
                    <span>Ver catálogo completo de tratamientos ({CLINIC_TREATMENTS.length})</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 3. Antes y Después */}
          <Link
            to="/antes-y-despues"
            className={`py-2 hover:text-[#181A1F] transition-colors whitespace-nowrap ${
              location.pathname === '/antes-y-despues' ? 'text-[#181A1F] border-b-2 border-[#181A1F]' : ''
            }`}
          >
            Antes y Después
          </Link>

          {/* 4. Dr. Castellanos */}
          <Link
            to="/dr-adrian-castellanos"
            className={`py-2 hover:text-[#181A1F] transition-colors whitespace-nowrap ${
              location.pathname === '/dr-adrian-castellanos' ? 'text-[#181A1F] border-b-2 border-[#181A1F]' : ''
            }`}
          >
            Dr. Castellanos
          </Link>

          {/* 5. 12 Cuotas 0% — Highlighted Benefit Pill */}
          <Link
            to="/financiamiento"
            className={`group relative overflow-hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all whitespace-nowrap ${
              location.pathname === '/financiamiento'
                ? 'bg-[#1D4D4F] text-white border-[#1D4D4F] shadow-xs'
                : 'bg-[#F3EFE9] hover:bg-[#EAE3D7] text-[#181A1F] border-[#D4C3A3] hover:border-[#A68557] shadow-[0_1px_6px_rgba(166,133,87,0.14)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
            <Percent
              size={12}
              className={location.pathname === '/financiamiento' ? 'text-[#D8B98A] shrink-0' : 'text-[#8A6B3F] shrink-0'}
            />
            <span className="relative font-extrabold">12 Cuotas</span>
            <span
              className={`relative px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-wider ${
                location.pathname === '/financiamiento'
                  ? 'bg-[#A68557] text-white'
                  : 'bg-[#1D4D4F] text-white'
              }`}
            >
              0% Interés
            </span>
          </Link>

          {/* 6. Sedes Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('sedes')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              to="/sedes"
              className={`flex items-center gap-1 py-2 hover:text-[#181A1F] transition-colors whitespace-nowrap ${
                activeDropdown === 'sedes' || location.pathname === '/sedes' ? 'text-[#181A1F]' : ''
              }`}
            >
              <span>Sedes</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${activeDropdown === 'sedes' ? 'rotate-180' : ''}`}
              />
            </Link>

            {activeDropdown === 'sedes' && (
              <div className="absolute top-full right-0 w-72 bg-white rounded-lg border border-slate-200 p-2 shadow-lg text-left animate-in fade-in slide-in-from-top-1 duration-150">
                <Link
                  to="/sedes#miraflores"
                  className="p-3 rounded-md hover:bg-[#FAF8F5] block transition-colors group"
                >
                  <strong className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] block">
                    Sede Miraflores (Piso 10)
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Torre Médica Miraflores frente a Parque Kennedy.
                  </span>
                </Link>

                <Link
                  to="/sedes#san-isidro"
                  className="p-3 rounded-md hover:bg-[#FAF8F5] block transition-colors group"
                >
                  <strong className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] block">
                    Sede San Isidro (El Golf)
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Av. Conquistadores 850. Valet parking en puerta.
                  </span>
                </Link>

                <div className="pt-2 border-t border-slate-100">
                  <Link
                    to="/sedes"
                    className="p-2 rounded text-[11px] font-bold text-[#1D4D4F] hover:bg-[#FAF8F5] flex items-center justify-between transition-colors"
                  >
                    <span>Ver información de ambas sedes</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => openBooking('Consulta Médica de Valoración')}
            className="px-4 py-2 rounded-md bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
          >
            <Calendar size={13} />
            <span>Agendar Cita</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Abrir Menú"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 text-left max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col space-y-3 text-sm font-bold text-slate-800">
            <Link
              to="/"
              className="py-1 hover:text-[#181A1F] transition-colors"
            >
              Inicio
            </Link>
            <Link
              to="/especialidades"
              className="py-1 hover:text-[#181A1F] transition-colors"
            >
              Especialidades Médicas
            </Link>
            <Link
              to="/tratamientos"
              className="py-1 hover:text-[#181A1F] transition-colors"
            >
              Tratamientos & Dermatología Láser
            </Link>
            <Link
              to="/antes-y-despues"
              className="py-1 hover:text-[#181A1F] transition-colors"
            >
              Casos Clínicos de Antes y Después
            </Link>
            <Link
              to="/dr-adrian-castellanos"
              className="py-1 hover:text-[#181A1F] transition-colors"
            >
              Dr. Adrián Castellanos (Especialista)
            </Link>
            <Link
              to="/financiamiento"
              className="px-3.5 py-2.5 rounded-lg bg-[#F3EFE9] border border-[#D4C3A3] text-[#181A1F] flex items-center justify-between gap-2 transition-colors"
            >
              <span className="inline-flex items-center gap-2 font-extrabold">
                <Percent size={14} className="text-[#8A6B3F]" />
                <span>Financia en 12 Cuotas</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#1D4D4F] text-white text-[10px] font-extrabold uppercase tracking-wider">
                0% Interés
              </span>
            </Link>
            <Link
              to="/sedes"
              className="py-1 hover:text-[#181A1F] transition-colors"
            >
              Sedes: Miraflores & San Isidro
            </Link>
          </nav>

          <div className="pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking('Consulta Médica de Valoración');
              }}
              className="w-full py-2.5 px-4 rounded-md bg-[#181A1F] text-white text-xs font-bold text-center"
            >
              Agendar Cita de Valoración
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
