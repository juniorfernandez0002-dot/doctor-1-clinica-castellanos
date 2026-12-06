import React from 'react';
import { BeforeAfterInteractive } from '../components/BeforeAfterInteractive';
import { ShieldCheck, CheckCircle2, Calendar } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const AntesDespuesPage: React.FC = () => {
  const { openBooking } = useClinic();

  return (
    <div className="pt-24 pb-20 bg-[#FAF8F5]">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#1D4D4F] uppercase">
              Portafolio Clínico Verificado
            </span>
            <span className="w-5 h-0.5 bg-[#1D4D4F]"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] tracking-tight">
            Casos Clínicos de Antes y Después
          </h1>

          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Resultados de procedimientos reales realizados por el Dr. Adrián Castellanos.
            Fotografías estandarizadas tomadas bajo la misma iluminación clínica y ángulo sin filtros ni retoques.
          </p>
        </div>
      </section>

      {/* Interactive Slider Section */}
      <BeforeAfterInteractive />

      {/* Clinical Standards */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#181A1F]">
                <ShieldCheck size={18} className="text-[#1D4D4F]" />
                <span>Consentimiento Informado</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Todas las imágenes cuentan con autorización y consentimiento expreso de los pacientes para fines de divulgación médica y científica.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#181A1F]">
                <CheckCircle2 size={18} className="text-[#1D4D4F]" />
                <span>Cero Retoque Digital</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                No utilizamos filtros cosméticos ni software de edición. Las fotos reflejan la evolución biológica y anatómica real de cada tejido.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-[#FAF8F5] border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#181A1F]">
                <Calendar size={18} className="text-[#1D4D4F]" />
                <span>Evaluación Personalizada</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cada rostro posee proporciones y estructuras únicas. Agenda tu valoración médica para evaluar la técnica precisa para tu caso.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => openBooking('Consulta para Valoración de Caso Clínico')}
              className="px-7 py-3.5 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
            >
              Solicitar Consulta de Valoración Presencial
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
