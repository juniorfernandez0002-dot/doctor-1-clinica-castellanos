import React from 'react';
import { motion } from 'framer-motion';

/**
 * Custom animated architectural SVG illustration demonstrating Fractional Laser CO2
 * epidermal resurfacing columns vs deep dermal collagen synthesis.
 */
export const FractionalLaserDiagram: React.FC = () => {
  return (
    <div className="p-6 rounded-2xl bg-[#111418] border border-white/10 text-white space-y-4">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#C8AA7E]">
        <span>MICRO-HAZ FRACCIONADO 10,600nm</span>
        <span>PRECISIÓN MICRÓNICA</span>
      </div>

      <svg viewBox="0 0 420 150" className="w-full h-36" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración técnica de Láser Fraccionado CO2">
        <defs>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DFC69C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#9A7B4F" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="dermisGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1B2027" />
            <stop offset="50%" stopColor="#262D38" />
            <stop offset="100%" stopColor="#1B2027" />
          </linearGradient>
        </defs>

        {/* Upper Optical Emitter Bar */}
        <rect x="40" y="8" width="340" height="12" rx="4" fill="#1B2027" stroke="#C8AA7E" strokeOpacity="0.45" />

        {/* Fractional Micro-Columns */}
        {[85, 145, 210, 275, 335].map((cx, i) => (
          <g key={i}>
            <motion.rect
              x={cx - 4}
              y="22"
              width="8"
              height="92"
              rx="4"
              fill="url(#beamGrad)"
              initial={{ scaleY: 0.4, opacity: 0.4 }}
              whileInView={{ scaleY: 1, opacity: 0.9 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
              style={{ transformOrigin: `${cx}px 22px` }}
            />
            <circle cx={cx} cy="112" r="7" stroke="#DFC69C" strokeOpacity="0.5" strokeDasharray="2 2" />
          </g>
        ))}

        {/* Epidermis & Dermis Layers */}
        <rect x="20" y="72" width="380" height="22" rx="4" fill="#C8AA7E" fillOpacity="0.12" stroke="#C8AA7E" strokeOpacity="0.3" />
        <rect x="20" y="98" width="380" height="42" rx="6" fill="url(#dermisGrad)" stroke="white" strokeOpacity="0.1" />

        {/* Technical Annotations */}
        <text x="28" y="87" fill="#DFC69C" fontSize="9" fontFamily="monospace" fontWeight="bold">EPIDERMIS · RENOVACIÓN CELULAR</text>
        <text x="28" y="122" fill="#D4CFC7" fontSize="9" fontFamily="monospace">DERMIS PROFUNDA · COLÁGENO NUEVO TIPO I & III</text>
      </svg>
    </div>
  );
};

/**
 * Custom Golden Ratio 3D Facial Telemetry Blueprint Illustration.
 */
export const FacialCalipersDiagram: React.FC = () => {
  return (
    <div className="p-6 rounded-2xl bg-[#111418] border border-white/10 text-white space-y-4">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#C8AA7E]">
        <span>ARMONIZACIÓN FULL FACE · PHI 1.618</span>
        <span>SIMETRÍA ANATÓMICA</span>
      </div>

      <svg viewBox="0 0 420 150" className="w-full h-36" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración de proporción áurea facial">
        {/* Horizontal Facial Thirds */}
        <line x1="30" y1="35" x2="390" y2="35" stroke="#C8AA7E" strokeOpacity="0.35" strokeDasharray="4 4" />
        <line x1="30" y1="75" x2="390" y2="75" stroke="#C8AA7E" strokeOpacity="0.55" strokeDasharray="4 4" />
        <line x1="30" y1="115" x2="390" y2="115" stroke="#C8AA7E" strokeOpacity="0.35" strokeDasharray="4 4" />

        {/* Central Vertical Axis */}
        <line x1="210" y1="12" x2="210" y2="138" stroke="#DFC69C" strokeOpacity="0.5" />

        {/* Sculpted Facial Contour Silhouette */}
        <motion.path
          d="M150 28 C148 75, 165 112, 210 132 C255 112, 272 75, 270 28"
          stroke="#DFC69C"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Jawline Vector Vectors */}
        <circle cx="164" cy="96" r="4" fill="#DFC69C" />
        <circle cx="256" cy="96" r="4" fill="#DFC69C" />
        <circle cx="210" cy="130" r="4.5" fill="#FFFFFF" stroke="#DFC69C" strokeWidth="2" />

        {/* Labels */}
        <text x="32" y="30" fill="#D4CFC7" fontSize="9" fontFamily="monospace">TERCIO SUPERIOR</text>
        <text x="32" y="70" fill="#DFC69C" fontSize="9" fontFamily="monospace">TERCIO MEDIO · PÓMULOS</text>
        <text x="32" y="110" fill="#D4CFC7" fontSize="9" fontFamily="monospace">MANDÍBULA & MENTÓN</text>
        <text x="290" y="80" fill="#DFC69C" fontSize="11" fontFamily="monospace" fontWeight="bold">φ 1 : 1.618</text>
      </svg>
    </div>
  );
};
