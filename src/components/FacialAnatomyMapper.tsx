import React, { useState } from 'react';
import { Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

interface FacialZone {
  id: string;
  code: string;
  zoneName: string;
  anatomyPlane: string;
  depthMm: string;
  treatmentName: string;
  recovery: string;
  clinicalNote: string;
  technology: string;
}

const FACIAL_ZONES: FacialZone[] = [
  {
    id: 'superior',
    code: 'Z-01',
    zoneName: 'Tercio Superior & Frente',
    anatomyPlane: 'Plano Muscular Frontal / Glabelar',
    depthMm: '2.0 mm – 3.0 mm',
    treatmentName: 'Toxina Botulínica Preventiva Full Face',
    recovery: 'Inmediata (0 días)',
    clinicalNote: 'Relajación selectiva de micro-fibras dinámicas preservando la expresividad natural y apertura de la mirada.',
    technology: 'Botox / Dysport con micro-aguja 32G',
  },
  {
    id: 'nasal',
    code: 'Z-02',
    zoneName: 'Dorso & Punta Nasal 3D',
    anatomyPlane: 'Plano Supraperióstico Profundo',
    depthMm: '3.5 mm – 4.5 mm',
    treatmentName: 'Rinomodelación Tridimensional Avanzada',
    recovery: 'Inmediata (sin férula)',
    clinicalNote: 'Rectificación de giba ósea y elevación del ángulo nasolabial en 20 minutos sin intervención quirúrgica.',
    technology: 'Ácido Hialurónico Juvederm Volux / Restylane Lyft',
  },
  {
    id: 'pomulos',
    code: 'Z-03',
    zoneName: 'Tercio Medio & Pómulos',
    anatomyPlane: 'Compartimento Graso Profundo Malar',
    depthMm: '3.0 mm – 4.0 mm',
    treatmentName: 'Proyección Malar & Triángulo de la Juventud',
    recovery: 'Inmediata (0 - 24 horas)',
    clinicalNote: 'Restitución de soporte óseo y reposicionamiento del tejido graso descendido con efecto lifting no quirúrgico.',
    technology: 'Ácido Hialurónico Cohesivo + Cánula Atraumática',
  },
  {
    id: 'labios',
    code: 'Z-04',
    zoneName: 'Labios & Arco de Cupido',
    anatomyPlane: 'Submucosa Superficial del Bermellón',
    depthMm: '1.5 mm – 2.0 mm',
    treatmentName: 'Armonización Labial & Técnica Rusa',
    recovery: '24 - 48 horas (leve edema)',
    clinicalNote: 'Eversión vertical anatómica respetando la proporción áurea labio superior e inferior (1 : 1.618).',
    technology: 'Juvederm Volbella / Restylane Kysse',
  },
  {
    id: 'mandibula',
    code: 'Z-05',
    zoneName: 'Mandíbula & Contorno del Cuello',
    anatomyPlane: 'Borde Óseo Mandibular & SMAS',
    depthMm: '4.0 mm – 5.0 mm',
    treatmentName: 'Definición de Ángulo Mandibular & Mentón',
    recovery: 'Inmediata (0 días)',
    clinicalNote: 'Marcación nítida del reborde óseo y estiramiento del tercio inferior eliminando el aspecto de papada.',
    technology: 'Bioestimulador Radiesse / Juvederm Volux',
  },
];

export const FacialAnatomyMapper: React.FC = () => {
  const { openBooking } = useClinic();
  const [selectedZone, setSelectedZone] = useState<FacialZone>(FACIAL_ZONES[1]); // Default to Rinomodelación

  return (
    <section id="mapa-facial" className="py-20 bg-white border-t border-b border-[#E8E4DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-[#8F7657]"></span>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8F7657] uppercase">
              Arquitectura Médica Facial
            </span>
            <span className="w-6 h-px bg-[#8F7657]"></span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#121316] leading-tight">
            Mapa Anatómico de Precisión Milimétrica
          </h2>

          <p className="text-[#585A60] text-sm sm:text-base leading-relaxed">
            Cada zona facial posee densidades y planos tisulares únicos. Seleccione una región anatómica para explorar el
            abordaje clínico personalizado del Dr. Adrián Castellanos.
          </p>
        </div>

        {/* Interactive Anatomy Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Zone Selector List (Flat, architectural, no shadows) */}
          <div className="lg:col-span-5 space-y-2">
            {FACIAL_ZONES.map((zone) => {
              const isSelected = selectedZone.id === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZone(zone)}
                  className={`w-full p-4 rounded-md text-left transition-all cursor-pointer border flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#FAF8F5] border-[#121316]'
                      : 'bg-white border-[#E8E4DD] hover:border-[#8F7657] hover:bg-[#FAF8F5]/50'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold tracking-widest px-1.5 py-0.5 rounded ${
                          isSelected ? 'bg-[#121316] text-white' : 'bg-[#E8E4DD] text-[#585A60]'
                        }`}
                      >
                        {zone.code}
                      </span>
                      <h3
                        className={`text-sm font-bold tracking-tight ${
                          isSelected ? 'text-[#121316]' : 'text-[#585A60]'
                        }`}
                      >
                        {zone.zoneName}
                      </h3>
                    </div>
                    <p className="text-xs text-[#8A8C92]">{zone.treatmentName}</p>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="text-[11px] font-semibold text-[#8F7657] block">
                      {zone.depthMm}
                    </span>
                    <span className="text-[10px] text-[#8A8C92] block">profundidad</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dossier Detail Card for Selected Zone */}
          <div className="lg:col-span-7 bg-[#FAF8F5] p-6 sm:p-8 rounded-lg border border-[#E8E4DD] text-left space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E8E4DD]">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#8F7657] block">
                  Plano Anatómico · {selectedZone.code}
                </span>
                <h3 className="font-editorial text-2xl font-bold text-[#121316] mt-1">
                  {selectedZone.treatmentName}
                </h3>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="text-xs font-semibold text-[#121316] block">
                  {selectedZone.anatomyPlane}
                </span>
                <span className="text-[11px] text-[#8A8C92]">Profundidad tisular: {selectedZone.depthMm}</span>
              </div>
            </div>

            {/* Clinical Narrative Note */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#121316] mb-1.5">
                Fundamento Clínico
              </h4>
              <p className="text-sm text-[#585A60] leading-relaxed">
                {selectedZone.clinicalNote}
              </p>
            </div>

            {/* Specifications Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8E4DD]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-white border border-[#E8E4DD] flex items-center justify-center shrink-0">
                  <ShieldCheck size={16} className="text-[#8F7657]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8A8C92] font-semibold block">
                    Tecnología / Insumo
                  </span>
                  <span className="text-xs font-semibold text-[#121316] block mt-0.5">
                    {selectedZone.technology}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-white border border-[#E8E4DD] flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-[#8F7657]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8A8C92] font-semibold block">
                    Tiempo de Reposo
                  </span>
                  <span className="text-xs font-semibold text-[#121316] block mt-0.5">
                    {selectedZone.recovery}
                  </span>
                </div>
              </div>
            </div>

            {/* Call to action for selected zone */}
            <div className="pt-6 border-t border-[#E8E4DD] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#585A60]">
                Protocolo personalizado según el análisis fotográfico facial previo.
              </div>

              <button
                type="button"
                onClick={() => openBooking(`Consulta para: ${selectedZone.treatmentName}`)}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#121316] hover:bg-[#2A2E35] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 shrink-0"
              >
                <span>Agendar para esta Zona</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
