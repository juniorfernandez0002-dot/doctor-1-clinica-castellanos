import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  FileCheck2,
  CreditCard,
  Award,
  CheckCircle2,
  Calendar,
  ArrowRight,
  MessageSquare,
  ChevronDown,
  Layers,
  Wallet,
  Sparkles,
} from 'lucide-react';
import { BankFinancingSection } from '../components/BankFinancingSection';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const FinanciamientoPage: React.FC = () => {
  const { formatPrice, openBooking, buildWhatsAppUrl } = useClinic();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const laserCo2 = CLINIC_TREATMENTS.find((t) => t.id === 'laser-co2-ultrapulse') || CLINIC_TREATMENTS[0];
  const rinomodelacion = CLINIC_TREATMENTS.find((t) => t.id === 'rinomodelacion-avanzada') || CLINIC_TREATMENTS[1];
  const morpheus = CLINIC_TREATMENTS.find((t) => t.id === 'morpheus8-hifu7d') || CLINIC_TREATMENTS[5];
  const fullFace = CLINIC_TREATMENTS.find((t) => t.id === 'armonizacion-full-face') || CLINIC_TREATMENTS[2];

  const featuredPlans = [
    {
      badge: 'Renovación Láser FDA',
      title: 'Plan Piel & Secuelas Láser CO2',
      treatment: laserCo2,
      highlights: [
        'Valoración dermatológica presencial incluida',
        'Anestesia tópica médica + láser CO2 10,600nm',
        'Guía de cuidados post-láser y control de evolución',
      ],
    },
    {
      badge: 'Más Solicitado · 0 Días Reposo',
      title: 'Plan Perfilado Nasal Armónico',
      treatment: rinomodelacion,
      featured: true,
      highlights: [
        'Análisis anatómico de perfil y ángulo nasolabial',
        'Ácido hialurónico reticulado sellado DIGEMID',
        'Desprecintado frente al paciente + revisión al día 14',
      ],
    },
    {
      badge: 'Lifting & Bioestimulación',
      title: 'Plan Tensado HIFU 7D & Morpheus8',
      treatment: morpheus,
      highlights: [
        'Mapeo facial y cervical de vectores SMAS',
        'Micro-agujas estériles individuales de un solo uso',
        'Controles programados para medir firmeza tisular',
      ],
    },
  ];

  const trustPillars = [
    {
      icon: CreditCard,
      title: '0% TCEA Sin Recargos',
      desc: 'El precio promocional dividido en 3, 6, 9 o 12 cuotas suma exactamente el mismo monto final. Sin comisiones ni intereses ocultos.',
    },
    {
      icon: FileCheck2,
      title: 'Presupuesto Cerrado por Escrito',
      desc: 'Tras la valoración con el Dr. Adrián Castellanos recibes tu cotización exacta antes de iniciar. Cero cargos imprevistos en consultorio.',
    },
    {
      icon: ShieldCheck,
      title: 'Boleta, Factura & Trazabilidad',
      desc: 'Emitimos boletas electrónicas y facturas médicas con RUC (20608945123), junto con el registro de lote DIGEMID de cada insumo.',
    },
    {
      icon: Award,
      title: 'Dirección Médica Directa',
      desc: 'Todos los tratamientos financiados son evaluados y ejecutados personalmente por el Dr. Adrián Castellanos (CMP 74819 · RNE 38291).',
    },
  ];

  const steps = [
    {
      step: 'Paso 01',
      title: 'Valoración Médica Presencial',
      desc: 'Evaluamos tu anatomía facial, calidad dérmica e indicaciones clínicas para confirmar si eres candidato idóneo al procedimiento.',
    },
    {
      step: 'Paso 02',
      title: 'Elección de Modalidad de Pago',
      desc: 'Defines si deseas cancelar al contado, con pago mixto (inicial + cuotas) o en 3, 6, 9 o 12 cuotas sin intereses en recepción.',
    },
    {
      step: 'Paso 03',
      title: 'Procedimiento & Seguimiento Incluido',
      desc: 'Apertura de insumos sellados frente a ti, emisión de comprobante electrónico y controles médicos posteriores sin pagos adicionales.',
    },
  ];

  const faqs = [
    {
      q: '¿Cómo accedo al beneficio de 12 cuotas sin intereses?',
      a: 'Presenta tu tarjeta de crédito BCP, BBVA, Interbank, Diners Club, Scotiabank o American Express al momento de pagar en recepción. Procesamos la operación directamente en nuestro terminal POS seleccionando 3, 6, 9 o 12 cuotas con 0% de recargo clínico.',
    },
    {
      q: '¿El financiamiento aplica para todos los tratamientos y planes combinados?',
      a: 'Sí. Aplica para los 9 tratamientos individuales del catálogo y para planes combinados diseñados tras valoración médica (por ejemplo, Armonización Facial Full Face + Toxina Botulínica o Láser CO2 + Hydrafacial).',
    },
    {
      q: '¿Puedo combinar una parte en efectivo o transferencia y el saldo en cuotas?',
      a: 'Sí. Ofrecemos pagos mixtos flexibles: puedes abonar un porcentaje inicial vía transferencia, Yape/Plin o efectivo y financiar únicamente el saldo restante en hasta 12 cuotas fijas sin intereses.',
    },
    {
      q: '¿Se emite comprobante de pago válido con RUC y qué garantías recibo?',
      a: 'Emitimos boleta o factura electrónica SUNAT a nombre del titular o empresa. Además, todo procedimiento incluye historia clínica, consentimiento informado y tarjeta de lote trazable de insumos originales.',
    },
    {
      q: '¿Qué sucede si primero deseo solo la evaluación médica antes de financiar?',
      a: 'Puedes agendar únicamente tu cita de valoración médica en Miraflores o San Isidro. Al recibir tu plan personalizado por escrito decides con total tranquilidad qué tratamiento iniciar y en cuántas cuotas.',
    },
  ];

  const scrollToSimulator = () => {
    const el = document.getElementById('cuotas');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-17 pb-20 bg-[#FAF8F5]">
      {/* 1. Full-Bleed Architectural Financing Hero Banner */}
      <section className="relative w-full min-h-[440px] lg:min-h-[490px] bg-[#141619] overflow-hidden flex items-center">
        <img
          src="/images/clinic/clinic-interior.webp"
          alt="Recepción Clínica Castellanos en Miraflores"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141619]/92 via-[#141619]/75 to-[#141619]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.36, 1] }}
            className="max-w-2xl space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#1D4D4F] text-white text-[10px] font-extrabold uppercase tracking-widest">
                <ShieldCheck size={12} />
                <span>Beneficio Directo · 0% TCEA Real</span>
              </span>
              <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-200">
                Miraflores &amp; San Isidro · Lima
              </span>
            </div>

            <div className="h-[1.5px] w-16 bg-gradient-to-r from-[#D8B98A] to-transparent" />

            <h1 className="text-3xl sm:text-5xl font-extrabold uppercase leading-[0.98] tracking-tight text-white">
              <span className="block text-white">Financia tu Tratamiento</span>
              <span className="block text-[#D8B98A] mt-1">Hasta en 12 Cuotas 0%</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
              Accede a tecnología láser FDA y medicina estética de autor sin descapitalizarte. Cuotas mensuales
              fijas en soles o dólares, presupuesto cerrado por escrito y trazabilidad oficial DIGEMID en cada sesión.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={scrollToSimulator}
                className="px-6 py-3.5 rounded-md bg-[#1D4D4F] hover:bg-[#163B3D] text-white font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-2 shadow-sm"
              >
                <span>Simular Mi Cuota 0%</span>
                <ArrowRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => openBooking('Valoración Médica con Financiamiento 12 Cuotas 0%')}
                className="px-5 py-3.5 rounded-md bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/35 backdrop-blur-xs transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <Calendar size={14} />
                <span>Agendar Valoración</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Institutional Financial Transparency Pillars */}
      <section className="py-12 bg-white border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {trustPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#DED7CB] text-[#1D4D4F] flex items-center justify-center">
                    <Icon size={17} />
                  </div>
                  <h2 className="text-sm font-extrabold text-[#181A1F]">{pillar.title}</h2>
                  <p className="text-xs text-[#4A4E57] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Calculator & Authorized Banks Section */}
      <BankFinancingSection />

      {/* 4. Flagship Clinical Plans & Real Monthly Installments */}
      <section className="py-20 bg-[#FAF8F5] border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="flex items-center justify-center gap-2.5">
              <span className="w-6 h-px bg-[#A68557]"></span>
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#8A6B3F] uppercase">
                Planes Clínicos Transparentes
              </span>
              <span className="w-6 h-px bg-[#A68557]"></span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181A1F] leading-tight">
              Ejemplos Reales en 12 Cuotas Sin Intereses
            </h2>
            <p className="text-sm text-[#4A4E57] leading-relaxed">
              Los montos reflejan exactamente los valores vigentes de nuestro catálogo médico, divididos en 12 cuotas
              fijas sin comisiones ocultas ni cobros posteriores no autorizados.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {featuredPlans.map((plan) => {
              const t = plan.treatment;
              const pricePEN = t.promoPricePEN || t.pricePEN;
              const priceUSD = t.promoPriceUSD || t.priceUSD;
              const monthlyPEN = Math.round(pricePEN / 12);
              const monthlyUSD = Math.round(priceUSD / 12);

              return (
                <div
                  key={t.id}
                  className={`bg-white rounded-2xl border p-7 flex flex-col justify-between transition-colors ${
                    plan.featured
                      ? 'border-[#A68557] shadow-[0_18px_45px_rgba(24,26,31,0.08)]'
                      : 'border-[#E5DFD5] hover:border-[#DED7CB]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-1 rounded text-[10px] font-extrabold uppercase tracking-wider ${
                          plan.featured
                            ? 'bg-[#1D4D4F] text-white'
                            : 'bg-[#F3EFE9] text-[#8A6B3F] border border-[#E5DFD5]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <span className="text-[11px] font-bold text-[#5A5D65]">{t.duration}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-[#181A1F] leading-snug">{plan.title}</h3>
                      <p className="text-xs text-[#1D4D4F] font-semibold mt-1">{t.name}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5]">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#5A5D65] block">
                        12 Cuotas Fijas Sin Intereses
                      </span>
                      <div className="flex items-baseline gap-2 mt-1">
                        <strong className="num-tabular text-3xl font-extrabold text-[#181A1F]">
                          {formatPrice(monthlyPEN, monthlyUSD)}
                        </strong>
                        <span className="text-xs font-bold text-[#8A6B3F]">/ mes</span>
                      </div>
                      <div className="text-[11px] text-[#4A4E57] mt-1 flex items-center justify-between">
                        <span>Total del procedimiento:</span>
                        <strong className="text-[#181A1F]">{formatPrice(pricePEN, priceUSD)}</strong>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-xs text-[#4A4E57]">
                      {plan.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-[#1D4D4F] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#EAE3D7] space-y-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openBooking(
                          `${t.name} — Plan 12 cuotas de ${formatPrice(monthlyPEN, monthlyUSD)}`
                        )
                      }
                      className={`w-full py-3 px-4 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                        plan.featured
                          ? 'bg-[#1D4D4F] hover:bg-[#163B3D] text-white'
                          : 'bg-[#181A1F] hover:bg-[#1D4D4F] text-white'
                      }`}
                    >
                      <Calendar size={13} />
                      <span>Solicitar este Plan 0%</span>
                    </button>

                    <Link
                      to={`/tratamiento/${t.id}`}
                      className="w-full py-2.5 px-4 rounded-lg border border-[#DED7CB] hover:border-[#181A1F] text-[#181A1F] text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Ver Ficha Técnica Completa</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Flexible Modalities & Combined Protocols */}
          <div className="bg-white rounded-2xl border border-[#DED7CB] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[#8A6B3F]">
                <Layers size={14} />
                <span>Modalidades Flexibles en Consultorio</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#181A1F]">
                Pagos Mixtos &amp; Planes Integrales Full Face
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4E57] leading-relaxed">
                Si prefieres reducir el monto en tu tarjeta de crédito o combinar tratamientos (como{' '}
                <strong className="text-[#181A1F]">{fullFace.name}</strong> desde{' '}
                <strong className="text-[#1D4D4F]">
                  {formatPrice(Math.round((fullFace.promoPricePEN || fullFace.pricePEN) / 12), Math.round((fullFace.promoPriceUSD || fullFace.priceUSD) / 12))}/mes
                </strong>
                ), armamos una liquidación mixta clara el mismo día de tu evaluación.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] space-y-1">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#181A1F]">
                    <Wallet size={14} className="text-[#8A6B3F]" />
                    <span>Ejemplo de Pago Mixto</span>
                  </div>
                  <p className="text-[11px] text-[#4A4E57] leading-relaxed">
                    Abona una parte por transferencia, Yape/Plin o efectivo y divide solo la diferencia hasta en 12
                    cuotas 0% con tu tarjeta.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] space-y-1">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#181A1F]">
                    <Sparkles size={14} className="text-[#1D4D4F]" />
                    <span>Evaluación Previa Transparente</span>
                  </div>
                  <p className="text-[11px] text-[#4A4E57] leading-relaxed">
                    Ningún cargo se procesa sin aprobación expresa del paciente y firma previa de consentimiento
                    informado médico.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F3EFE9] rounded-xl border border-[#DED7CB] p-6 space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#8A6B3F] block">
                Atención Prioritaria de Presupuestos
              </span>
              <h4 className="text-lg font-extrabold text-[#181A1F] leading-snug">
                ¿Necesitas cotizar un plan personalizado o pago con tarjeta corporativa?
              </h4>
              <p className="text-xs text-[#4A4E57] leading-relaxed">
                Nuestro equipo administrativo en Miraflores y San Isidro coordina tu evaluación presencial con el Dr.
                Adrián Castellanos y confirma facilidades al instante.
              </p>
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => openBooking('Cotización Personalizada y Pago Mixto 12 Cuotas 0%')}
                  className="w-full py-3 px-4 rounded-lg bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar size={13} />
                  <span>Solicitar Presupuesto Presencial</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'Hola Clínica Castellanos, deseo consultar sobre financiamiento en 12 cuotas 0% y modalidades de pago mixto.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare size={13} />
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Transparent 3-Step Financing Workflow */}
      <section className="py-16 bg-white border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8A6B3F]">
              Proceso Administrativo Claro
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181A1F]">
              Así funciona tu financiamiento paso a paso
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] space-y-2.5"
              >
                <span className="inline-block px-2.5 py-1 rounded bg-[#1D4D4F] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  {s.step}
                </span>
                <h3 className="text-base font-extrabold text-[#181A1F]">{s.title}</h3>
                <p className="text-xs text-[#4A4E57] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Frequently Asked Questions */}
      <section className="py-16 bg-[#FAF8F5] text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8A6B3F]">
              Resuelve tus Dudas Financieras
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181A1F]">
              Preguntas Frecuentes sobre el Pago en Cuotas
            </h2>
            <p className="text-xs text-[#5A5D65]">
              Todo lo que necesitas saber antes de tu cita en Miraflores o San Isidro.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-[#E5DFD5] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span className="text-sm font-extrabold text-[#181A1F]">{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[#1D4D4F] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-[#4A4E57] leading-relaxed border-t border-[#EAE3D7]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={() => openBooking('Consulta con Financiamiento en 12 Cuotas 0%')}
              className="px-7 py-3.5 bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-extrabold uppercase tracking-wider rounded-md transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <Calendar size={14} />
              <span>Agendar Cita con Financiamiento 0%</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
