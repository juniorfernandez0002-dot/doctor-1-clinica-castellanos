import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

const TECHNOLOGIES = [
  {
    name: 'Láser CO2 Fraccionado UltraPulse',
    brand: 'Lumenis (EE.UU.)',
    specs: 'Longitud de onda 10,600 nm con escáner digital',
    indications: 'Secuelas profundas de acné, poros dilatados, manchas solares y renovación epidérmica completa.',
    approval: 'Aprobación FDA & CE Médica',
    tag: 'Ablativo Fraccionado',
  },
  {
    name: 'Fotona Dynamis 4D',
    brand: 'Fotona Medical (Europa)',
    specs: 'Doble emisión sinérgica Er:YAG (2,940 nm) + Nd:YAG (1,064 nm)',
    indications: 'Lifting 4D sin cirugía, abordaje intraoral para pliegues nasogenianos y tensado de cuello.',
    approval: 'Certificación FDA',
    tag: 'Doble Longitud de Onda',
  },
  {
    name: 'Morpheus8 Subdermal Remodeling',
    brand: 'InMode (Israel / EE.UU.)',
    specs: 'Radiofrecuencia fraccionada con micro-agujas de hasta 4 mm',
    indications: 'Retracción profunda del tejido conectivo, eliminación de flacidez y marcación mandibular.',
    approval: 'Aprobación FDA Clase II',
    tag: 'Radiofrecuencia Fraccionada',
  },
  {
    name: 'Ultraformer III MPT',
    brand: 'Classys Medical',
    specs: 'Ultrasonido Micro y Macro Focalizado (HIFU de alta precisión)',
    indications: 'Efecto lifting en tercio inferior, reducción de papada y estimulación de colágeno sin reposo.',
    approval: 'Certificación Médica Internacional',
    tag: 'HIFU Avanzado',
  },
];

export const LaserTechnologySection: React.FC = () => {
  const { openBooking } = useClinic();

  return (
    <section id="tecnologia" className="py-22 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
              Equipamiento de Grado Médico
            </span>
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2942] leading-tight">
            Tecnología Láser Aprobada por la FDA
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Invertimos en aparatología médica original y calibrada periódicamente por los fabricantes oficiales
            para garantizar tratamientos con máxima seguridad y resultados reproducibles.
          </p>
        </div>

        {/* 4 Cards Grid (Flat, hairline border, zero shadows) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECHNOLOGIES.map((tech, idx) => (
            <div
              key={idx}
              className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-6 flex flex-col justify-between text-left hover:border-slate-400 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488] bg-white px-2 py-0.5 rounded border border-slate-200">
                    {tech.tag}
                  </span>
                  <ShieldCheck size={16} className="text-[#0D9488]" />
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-[#0F2942] leading-snug">
                    {tech.name}
                  </h3>
                  <span className="text-xs text-slate-500 font-semibold block mt-0.5">
                    {tech.brand}
                  </span>
                </div>

                <div className="text-xs text-slate-700 bg-white p-2.5 rounded border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">
                    Especificación
                  </span>
                  <span className="font-semibold block mt-0.5">
                    {tech.specs}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {tech.indications}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-[11px]">
                <span className="font-bold text-slate-700">
                  {tech.approval}
                </span>
                <button
                  type="button"
                  onClick={() => openBooking(`Información sobre: ${tech.name}`)}
                  className="text-[#0F2942] font-bold hover:underline cursor-pointer"
                >
                  Consultar →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
