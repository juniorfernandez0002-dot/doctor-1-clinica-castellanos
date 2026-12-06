import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroStage } from '../components/HeroStage';
import { ServicesShowcase } from '../components/ServicesShowcase';
import { BeforeAfterInteractive } from '../components/BeforeAfterInteractive';
import { DoctorAuthoritySection } from '../components/DoctorAuthoritySection';
import { LaserTechnologySection } from '../components/LaserTechnologySection';
import { BankFinancingSection } from '../components/BankFinancingSection';
import { LocationsSection } from '../components/LocationsSection';
import { PatientReviewsSection } from '../components/PatientReviewsSection';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroStage />

      {/* Specialties Highlight Strip */}
      <section className="bg-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <Link
              to="/especialidades#dermatologia-laser"
              className="p-6 rounded-lg bg-[#FAF8F5] border border-slate-200 hover:border-[#1D4D4F] transition-all group cursor-pointer"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1D4D4F] block mb-1">
                Especialidad Médica 01
              </span>
              <h3 className="text-lg font-extrabold text-[#181A1F] group-hover:text-[#1D4D4F] transition-colors">
                Dermatología Láser Quirúrgica
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Tratamiento avanzado de secuelas de acné, manchas rebeldes y cicatrices con Láser CO2 UltraPulse y Fotona 4D.
              </p>
              <span className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] inline-flex items-center gap-1 mt-3">
                Conocer especialidad →
              </span>
            </Link>

            <Link
              to="/especialidades#armonizacion-facial"
              className="p-6 rounded-lg bg-[#FAF8F5] border border-slate-200 hover:border-[#1D4D4F] transition-all group cursor-pointer"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1D4D4F] block mb-1">
                Especialidad Médica 02
              </span>
              <h3 className="text-lg font-extrabold text-[#181A1F] group-hover:text-[#1D4D4F] transition-colors">
                Armonización Facial Tridimensional
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Rinomodelación sin cirugía en 20 min, perfilado mandibular y proyección malar con ácido hialurónico reticulado.
              </p>
              <span className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] inline-flex items-center gap-1 mt-3">
                Conocer especialidad →
              </span>
            </Link>

            <Link
              to="/especialidades#rejuvenecimiento"
              className="p-6 rounded-lg bg-[#FAF8F5] border border-slate-200 hover:border-[#1D4D4F] transition-all group cursor-pointer"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1D4D4F] block mb-1">
                Especialidad Médica 03
              </span>
              <h3 className="text-lg font-extrabold text-[#181A1F] group-hover:text-[#1D4D4F] transition-colors">
                Rejuvenecimiento & Antiedad
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Toxina botulínica preventiva, bioestimulación de colágeno propio (Radiesse / Sculptra) y tensado Morpheus8.
              </p>
              <span className="text-xs font-bold text-[#181A1F] group-hover:text-[#1D4D4F] inline-flex items-center gap-1 mt-3">
                Conocer especialidad →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <ServicesShowcase />

      {/* Banner to Explore All Treatments */}
      <section className="bg-white py-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F3EFE9] text-[#181A1F] rounded-xl border border-[#E5DFD5] p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A6B3F]">
                Catálogo Clínico Completo
              </span>
              <h3 className="text-2xl font-extrabold text-[#181A1F]">
                ¿Buscas un procedimiento específico o personalizado?
              </h3>
              <p className="text-xs text-[#4A4E57] max-w-xl">
                Explora cada tratamiento con ficha técnica detallada, tecnología utilizada, tiempos de reposo y simulador de 12 cuotas.
              </p>
            </div>
            <Link
              to="/tratamientos"
              className="px-6 py-3.5 bg-[#1D4D4F] hover:bg-[#163B3D] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <span>Ver Todos los Tratamientos</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <BeforeAfterInteractive />
      <DoctorAuthoritySection />
      <LaserTechnologySection />
      <BankFinancingSection />
      <LocationsSection />
      <PatientReviewsSection />
    </div>
  );
};
