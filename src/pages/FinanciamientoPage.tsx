import React from 'react';
import { BankFinancingSection } from '../components/BankFinancingSection';
import { HelpCircle } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const FinanciamientoPage: React.FC = () => {
  const { openBooking } = useClinic();

  const faqs = [
    {
      q: '¿Cómo accedo al beneficio de 12 cuotas sin intereses?',
      a: 'Simplemente presenta tu tarjeta de crédito BCP, BBVA, Interbank, Diners Club, Scotiabank o American Express al momento de realizar el pago en recepción. Se procesa a través de nuestro terminal POS seleccionando el número de cuotas (3, 6, 9 o 12) con 0% de recargo.',
    },
    {
      q: '¿El financiamiento aplica para todos los tratamientos?',
      a: 'Sí, aplica para todos los tratamientos del catálogo: Láser CO2 Fraccionado, Rinomodelación, Armonización Facial Full Face, Morpheus8, Botox y bioestimuladores de colágeno.',
    },
    {
      q: '¿Se emite comprobante de pago válido para seguros?',
      a: 'Sí, emitimos boletas electrónicas y facturas médicas con RUC para todos los procedimientos realizados por el Dr. Adrián Castellanos.',
    },
    {
      q: '¿Puedo pagar una parte en efectivo y el saldo en cuotas?',
      a: 'Por supuesto. Puedes realizar pagos mixtos: por ejemplo, abonar una inicial en efectivo o transferencia bancaria y financiar el resto en hasta 12 cuotas fijas sin intereses.',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
            <span className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
              Facilidades de Pago en Lima
            </span>
            <span className="w-5 h-0.5 bg-[#0D9488]"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] tracking-tight">
            Financiamiento en 12 Cuotas Sin Intereses
          </h1>

          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Invierte en tu bienestar y armonía facial dividiendo el monto en cuotas mensuales fijas,
            sin comisiones ocultas ni sobrecostos bancarios.
          </p>
        </div>
      </section>

      {/* Calculator & Bank Logos Section */}
      <BankFinancingSection />

      {/* Frequently Asked Questions */}
      <section className="py-16 bg-white border-b border-slate-200 text-left">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-extrabold text-[#0F2942]">
              Preguntas Frecuentes sobre el Pago en Cuotas
            </h2>
            <p className="text-xs text-slate-500">
              Todo lo que necesitas saber antes de tu cita en Miraflores o San Isidro.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-5 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-2">
                <div className="flex items-start gap-2.5">
                  <HelpCircle size={16} className="text-[#0D9488] shrink-0 mt-0.5" />
                  <h3 className="text-sm font-extrabold text-[#0F2942]">
                    {faq.q}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 text-center">
            <button
              type="button"
              onClick={() => openBooking('Consulta con Financiamiento en 12 Cuotas 0%')}
              className="px-6 py-3.5 bg-[#0F2942] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
            >
              Agendar Cita con Financiamiento 0%
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
