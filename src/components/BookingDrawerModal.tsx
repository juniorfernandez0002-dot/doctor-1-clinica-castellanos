import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar } from 'lucide-react';
import { CLINIC_TREATMENTS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';

export const BookingDrawerModal: React.FC = () => {
  const { isBookingOpen, closeBooking, bookingTreatmentName, buildWhatsAppUrl } = useClinic();

  const [treatment, setTreatment] = useState(bookingTreatmentName || CLINIC_TREATMENTS[0].name);
  const [sede, setSede] = useState('Miraflores (Torre Médica Piso 10)');
  const [horario, setHorario] = useState('Mañana (9:00 am - 1:00 pm)');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (bookingTreatmentName) {
      setTreatment(bookingTreatmentName);
    }
  }, [bookingTreatmentName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hola Clínica Dr. Adrián Castellanos, mi nombre es ${name || 'un paciente interesado'}. Deseo agendar una consulta de valoración para: *${treatment}* en la sede *${sede}*, en el horario *${horario}*. Mi teléfono es ${phone || 'adjunto'}.`;
    window.open(buildWhatsAppUrl(message), '_blank');
    closeBooking();
  };

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="relative w-full max-w-lg rounded-lg bg-white p-6 sm:p-8 border border-slate-300 text-left space-y-6 max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={closeBooking}
              className="absolute top-5 right-5 p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Cerrar Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pr-8">
              <span className="text-[11px] font-bold text-[#1D4D4F] uppercase tracking-wider block">
                Citas & Valoración Médica
              </span>
              <h3 className="text-2xl font-extrabold text-[#181A1F]">
                Reserva tu Cita con el Dr. Castellanos
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Atención en Miraflores y San Isidro. Escáner facial dermatoscópico incluido en tu consulta.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 uppercase tracking-wider block">
                  1. Tratamiento de Interés
                </label>
                <select
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full p-3 rounded-md bg-[#FAF8F5] border border-slate-200 font-bold text-slate-800 focus:outline-none focus:border-[#181A1F]"
                >
                  {CLINIC_TREATMENTS.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                  <option value="Consulta de Diagnóstico Facial Integral">
                    Consulta de Diagnóstico Facial Integral con Escáner
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 uppercase tracking-wider block">
                  2. Sede Preferida
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Miraflores (Torre Médica Piso 10)',
                    'San Isidro (Zona Conquistadores)',
                  ].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSede(s)}
                      className={`p-2.5 rounded-md text-left font-bold border transition-colors cursor-pointer ${
                        sede === s
                          ? 'bg-[#181A1F] text-white border-[#181A1F]'
                          : 'bg-[#FAF8F5] text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 uppercase tracking-wider block">
                  3. Turno de Preferencia
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Mañana (9:00 am - 1:00 pm)',
                    'Tarde (2:00 pm - 7:30 pm)',
                  ].map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHorario(h)}
                      className={`p-2.5 rounded-md text-center font-bold border transition-colors cursor-pointer ${
                        horario === h
                          ? 'bg-[#181A1F] text-white border-[#181A1F]'
                          : 'bg-[#FAF8F5] text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 uppercase tracking-wider block">
                    Tu Nombre Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Valeria Mendoza"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-md bg-[#FAF8F5] border border-slate-200 text-slate-900 font-semibold focus:outline-none focus:border-[#181A1F]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 uppercase tracking-wider block">
                    Teléfono Celular / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. +51 987 654 321"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 rounded-md bg-[#FAF8F5] border border-slate-200 text-slate-900 font-semibold focus:outline-none focus:border-[#181A1F]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-md bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirmar Solicitud de Cita por WhatsApp</span>
              </button>

              <p className="text-[10px] text-slate-400 text-center">
                Atención bajo reserva médica previa. Privacidad de datos protegida.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
