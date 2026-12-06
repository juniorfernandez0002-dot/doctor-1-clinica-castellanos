import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Send } from 'lucide-react';

interface LibroReclamacionesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LibroReclamacionesModal: React.FC<LibroReclamacionesModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [claimType, setClaimType] = useState<'reclamo' | 'queja'>('reclamo');
  const [formData, setFormData] = useState({
    nombre: '',
    tipoDoc: 'DNI',
    numDoc: '',
    telefono: '',
    correo: '',
    domicilio: '',
    sede: 'Miraflores (Torre Médica Piso 10)',
    servicio: 'Consulta o Tratamiento Médico',
    monto: '',
    detalle: '',
    pedido: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="relative w-full max-w-2xl rounded-xl bg-white p-6 sm:p-8 border border-slate-300 text-left space-y-6 max-h-[92vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={resetForm}
              className="absolute top-4 right-4 p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Cerrar Libro de Reclamaciones"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Official Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 pr-8">
              <div className="flex items-center gap-3">
                <img
                  src="/images/brands/libro-reclamaciones.webp"
                  alt="Libro de Reclamaciones Perú"
                  className="h-10 sm:h-12 object-contain shrink-0"
                />
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1D4D4F] block">
                    Conforme al D.S. N° 011-2011-PCM & Ley N° 29571
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#181A1F] leading-tight">
                    Libro de Reclamaciones Virtual
                  </h3>
                </div>
              </div>

              <div className="text-left sm:text-right text-[11px] text-slate-500 shrink-0 bg-slate-50 p-2 rounded border border-slate-200">
                <span className="block font-bold text-slate-800">Hoja N°: 000412-2026</span>
                <span className="block text-[10px]">RUC: 20608945123</span>
              </div>
            </div>

            {/* Corporate Identification */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-[11px] text-slate-600 space-y-1">
              <p>
                <strong className="text-slate-900">Razón Social:</strong> Inversiones Médicas Castellanos S.A.C.
              </p>
              <p>
                <strong className="text-slate-900">Establecimiento de Salud:</strong> Clínica Castellanos (Miraflores & San Isidro)
              </p>
              <p className="text-[10px] text-slate-500">
                * Conforme al Código de Protección y Defensa del Consumidor, el proveedor debe dar respuesta al reclamo en un plazo no mayor a quince (15) días hábiles.
              </p>
            </div>

            {submitted ? (
              /* Success State */
              <div className="p-8 text-center space-y-4 bg-[#F3EFE9] rounded-xl border border-[#DED7CB]">
                <div className="w-14 h-14 rounded-full bg-white border border-[#DED7CB] text-[#1D4D4F] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-extrabold text-[#181A1F]">
                    Reclamación Registrada con Éxito
                  </h4>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    Hemos registrado formalmente su solicitud en nuestro sistema. Se ha remitido una copia digital
                    con valor legal a su correo electrónico: <strong>{formData.correo}</strong>.
                  </p>
                </div>
                <div className="p-3 bg-white rounded border border-[#DED7CB] max-w-xs mx-auto text-xs">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Código de Seguimiento</span>
                  <strong className="text-base text-[#181A1F] tracking-wider font-extrabold">REC-2026-00412</strong>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2.5 bg-[#181A1F] text-white text-xs font-bold uppercase tracking-wider rounded-md hover:bg-[#1D4D4F] transition-colors"
                >
                  Cerrar Ventana
                </button>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {/* 1. Datos del Consumidor */}
                <div className="space-y-2">
                  <span className="font-extrabold text-[#181A1F] uppercase tracking-wider block border-b border-slate-200 pb-1">
                    1. Identificación del Consumidor Reclamante
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Nombre Completo *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. María Fernanda Rossi"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Doc.</label>
                        <select
                          value={formData.tipoDoc}
                          onChange={(e) => setFormData({ ...formData, tipoDoc: e.target.value })}
                          className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 font-medium"
                        >
                          <option value="DNI">DNI</option>
                          <option value="CE">C.E.</option>
                          <option value="Pasaporte">Pasaporte</option>
                        </select>
                      </div>
                      <div className="col-span-2">
                        <label className="block text-slate-700 font-bold mb-1">N° Documento *</label>
                        <input
                          type="text"
                          required
                          placeholder="45892147"
                          value={formData.numDoc}
                          onChange={(e) => setFormData({ ...formData, numDoc: e.target.value })}
                          className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Teléfono / Móvil *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+51 987 654 321"
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-slate-700 font-bold mb-1">Correo Electrónico *</label>
                      <input
                        type="email"
                        required
                        placeholder="tu-email@gmail.com"
                        value={formData.correo}
                        onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                        className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Domicilio Legal</label>
                    <input
                      type="text"
                      placeholder="Av. Principal 123, Miraflores, Lima"
                      value={formData.domicilio}
                      onChange={(e) => setFormData({ ...formData, domicilio: e.target.value })}
                      className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                    />
                  </div>
                </div>

                {/* 2. Servicio Contratado */}
                <div className="space-y-2 pt-2">
                  <span className="font-extrabold text-[#181A1F] uppercase tracking-wider block border-b border-slate-200 pb-1">
                    2. Identificación del Servicio Contratado
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Sede de Atención</label>
                      <select
                        value={formData.sede}
                        onChange={(e) => setFormData({ ...formData, sede: e.target.value })}
                        className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 font-medium"
                      >
                        <option value="Miraflores (Torre Médica Piso 10)">Miraflores (Piso 10)</option>
                        <option value="San Isidro (Zona Conquistadores)">San Isidro (El Golf)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Tratamiento o Servicio</label>
                      <input
                        type="text"
                        placeholder="Ej. Láser CO2, Rinomodelación, etc."
                        value={formData.servicio}
                        onChange={(e) => setFormData({ ...formData, servicio: e.target.value })}
                        className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Monto Reclamado (S/)</label>
                      <input
                        type="text"
                        placeholder="Ej. 1290"
                        value={formData.monto}
                        onChange={(e) => setFormData({ ...formData, monto: e.target.value })}
                        className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Detalle de la Reclamación */}
                <div className="space-y-2 pt-2">
                  <span className="font-extrabold text-[#181A1F] uppercase tracking-wider block border-b border-slate-200 pb-1">
                    3. Detalle de la Reclamación
                  </span>

                  <div className="grid grid-cols-2 gap-3 py-1">
                    <label
                      className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-colors ${
                        claimType === 'reclamo'
                          ? 'bg-[#F3EFE9] border-[#1D4D4F] text-[#181A1F]'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <div>
                        <strong className="block text-xs font-bold">RECLAMO</strong>
                        <span className="text-[10px] text-slate-500 block">
                          Disconformidad relacionada a los servicios o productos brindados.
                        </span>
                      </div>
                      <input
                        type="radio"
                        name="claimType"
                        checked={claimType === 'reclamo'}
                        onChange={() => setClaimType('reclamo')}
                        className="accent-[#1D4D4F]"
                      />
                    </label>

                    <label
                      className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-colors ${
                        claimType === 'queja'
                          ? 'bg-[#F3EFE9] border-[#1D4D4F] text-[#181A1F]'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <div>
                        <strong className="block text-xs font-bold">QUEJA</strong>
                        <span className="text-[10px] text-slate-500 block">
                          Malestar o descontento respecto a la atención al público.
                        </span>
                      </div>
                      <input
                        type="radio"
                        name="claimType"
                        checked={claimType === 'queja'}
                        onChange={() => setClaimType('queja')}
                        className="accent-[#1D4D4F]"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Detalle de los Hechos (Descripción del Reclamo / Queja) *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Describa detalladamente lo sucedido..."
                      value={formData.detalle}
                      onChange={(e) => setFormData({ ...formData, detalle: e.target.value })}
                      className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Pedido Concreto del Consumidor *
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder="Indique qué solución o medida solicita a la clínica..."
                      value={formData.pedido}
                      onChange={(e) => setFormData({ ...formData, pedido: e.target.value })}
                      className="w-full p-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:border-[#181A1F]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-md bg-[#181A1F] hover:bg-[#1D4D4F] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send size={14} />
                    <span>Enviar Reclamación Formal</span>
                  </button>
                  <p className="text-[10px] text-slate-400 text-center mt-2">
                    La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante INDECOPI.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
