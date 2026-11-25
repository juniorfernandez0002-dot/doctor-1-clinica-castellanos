import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Calendar } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const EspecialidadesPage: React.FC = () => {
  const { openBooking } = useClinic();

  const specialties = [
    {
      id: 'dermatologia-laser',
      code: 'ESP-01',
      title: 'Dermatología Láser Quirúrgica',
      tagline: 'Renovación Celular Profunda y Tratamiento Avanzado de Cicatrices',
      description:
        'Especialidad centrada en la aplicación médica de longitudes de onda ablativas y fraccionadas para regenerar la dermis dañada por el acné severo, fotoenvejecimiento solar, manchas rebeldes y cicatrices traumáticas.',
      image: '/images/clinic/laser-co2.jpg',
      technologies: ['Láser CO2 Fraccionado UltraPulse (10,600 nm)', 'Fotona Dynamis 4D (Er:YAG + Nd:YAG)'],
      procedures: [
        { name: 'Láser CO2 Fraccionado UltraPulse 4D', id: 'laser-co2-ultrapulse' },
        { name: 'Fotona 4D Lifting Láser Facial', id: 'fotona-4d-lifting' },
        { name: 'Blefaroplastia Láser No Ablativa', id: 'blefaroplastia-laser' },
      ],
      benefits: [
        'Eliminación de cicatrices en picahielo, furgón y onduladas',
        'Cierre visible de poros y uniformización del tono de la piel',
        'Estimulación masiva de colágeno nuevo tipo I y III',
        'Protocolo de recuperación asistida con fototerapia regenerativa',
      ],
    },
    {
      id: 'armonizacion-facial',
      code: 'ESP-02',
      title: 'Armonización Facial Tridimensional',
      tagline: 'Estructuración y Perfilado Anatómico sin Quirófano',
      description:
        'Abordaje geométrico del rostro basado en la proporción áurea y vectores de tracción natural. Modela el contorno nasal, proyecta el mentón y define el reborde mandibular en sesiones de 20 a 30 minutos sin incapacidad laboral.',
      image: '/images/clinic/rinomodelacion.jpg',
      technologies: ['Ácido Hialurónico de Alta Densidad (Juvederm Volux / Restylane)', 'Micro-Cánulas Atraumáticas 25G'],
      procedures: [
        { name: 'Rinomodelación Avanzada sin Cirugía', id: 'rinomodelacion-avanzada' },
        { name: 'Armonización Facial Full Face', id: 'armonizacion-full-face' },
        { name: 'Labios Rusos Russian Lips', id: 'labios-rusos-volume' },
      ],
      benefits: [
        'Corrección inmediata de giba y ángulo nasal sin férulas',
        'Marcación del arco mandibular eliminando el aspecto de papada',
        'Insumos 100% sellados abiertos en presencia del paciente',
        'Resultados inmediatos con 0 días de reposo obligatorio',
      ],
    },
    {
      id: 'rejuvenecimiento',
      code: 'ESP-03',
      title: 'Rejuvenecimiento & Bioestimulación Antiedad',
      tagline: 'Preservación de la Juventud sin Rigidez ni Pérdida de Expresión',
      description:
        'Protocolos preventivos y correctivos enfocados en restaurar la elasticidad, firmeza y soporte dérmico. Actúa directamente sobre los compartimentos grasos y la relajación selectiva de la musculatura dinámica.',
      image: '/images/clinic/bioestimuladores.jpg',
      technologies: ['Toxina Botulínica Aprobada FDA (Botox / Dysport)', 'Morpheus8 Radiofrecuencia Fraccionada', 'Radiesse Hidroxiapatita de Calcio'],
      procedures: [
        { name: 'Morpheus8 Tensado Subdérmico Facial', id: 'morpheus8-hifu7d' },
        { name: 'Bioestimulador de Colágeno Radiesse', id: 'bioestimuladores-radiesse-sculptra' },
        { name: 'Toxina Botulínica Preventiva 3 Zonas', id: 'botox-preventivo-3zonas' },
      ],
      benefits: [
        'Atenuación de líneas de expresión en frente y contorno ocular',
        'Tensado del SMAS y retracción tisular progresiva',
        'Efecto tensor duradero de 12 a 18 meses',
        'Preservación de la mímica facial 100% natural',
      ],
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#F8FAFC]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
              Áreas de Práctica Médica
            </span>
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] tracking-tight">
            Especialidades Médicas y Quirúrgicas
          </h1>

          <p className="text-slate-600 text-base max-w-3xl mx-auto leading-relaxed">
            El Dr. Adrián Castellanos dirige tres áreas clínicas especializadas para abordar de manera integral
            las necesidades estéticas y dermatológicas de cada paciente con criterio médico y rigor científico.
          </p>
        </div>
      </section>

      {/* Specialties Detailed Stack */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {specialties.map((esp, index) => (
          <section
            key={esp.id}
            id={esp.id}
            className="bg-white rounded-xl border border-slate-200 p-8 sm:p-12 text-left"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Image & Technologies */}
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-4/3 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={esp.image}
                    alt={esp.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#0F2942] text-white text-[10px] font-bold px-2.5 py-1 rounded tracking-wider uppercase">
                    {esp.code}
                  </span>
                </div>

                <div className="mt-4 p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                    Plataformas & Tecnologías
                  </span>
                  {esp.technologies.map((t, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <CheckCircle2 size={13} className="text-[#0D9488] shrink-0" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Narrative & Procedures */}
              <div className={`lg:col-span-7 space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div>
                  <span className="text-xs font-bold text-[#0D9488] uppercase tracking-wider block">
                    {esp.tagline}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2942] mt-1">
                    {esp.title}
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {esp.description}
                </p>

                {/* Benefits List */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs uppercase font-bold tracking-wider text-slate-800 block">
                    Beneficios y Resultados Clínicos:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    {esp.benefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-[#0D9488] font-bold">✓</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Linked Procedures */}
                <div className="pt-4 border-t border-slate-100">
                  <span className="text-xs uppercase font-bold tracking-wider text-slate-800 block mb-2.5">
                    Procedimientos en esta Especialidad:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {esp.procedures.map((proc) => (
                      <Link
                        key={proc.id}
                        to={`/tratamiento/${proc.id}`}
                        className="px-3 py-1.5 rounded bg-slate-100 hover:bg-[#0F2942] text-slate-800 hover:text-white text-xs font-bold transition-colors border border-slate-200"
                      >
                        {proc.name} →
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openBooking(`Consulta para: ${esp.title}`)}
                    className="px-5 py-3 bg-[#0F2942] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Calendar size={14} />
                    <span>Agendar Valoración Médica</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
