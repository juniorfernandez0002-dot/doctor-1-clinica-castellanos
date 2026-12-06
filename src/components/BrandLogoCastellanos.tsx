import React from 'react';

interface BrandLogoCastellanosProps {
  className?: string;
  light?: boolean;
  size?: number;
}

/**
 * Bespoke Medical Emblem for Clínica Castellanos:
 * Precision clinical syringe entwined with the Asclepius serpent inside an architectural crest.
 */
export const BrandLogoCastellanos: React.FC<BrandLogoCastellanosProps> = ({
  className = 'w-9 h-9',
  light = false,
  size = 38,
}) => {
  const shieldFill = light ? '#181A1F' : '#FFFFFF';
  const shieldStroke = light ? '#FFFFFF' : '#181A1F';
  const needleColor = light ? '#E2E8F0' : '#181A1F';
  const tealAccent = '#1D4D4F';
  const goldAccent = '#A68557';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
      role="img"
      aria-label="Clínica Castellanos — Emblema Médico"
    >
      {/* Clinical Hexagonal Shield */}
      <path
        d="M32 4L54 12.5V31.5C54 44.5 44.2 54.4 32 59C19.8 54.4 10 44.5 10 31.5V12.5L32 4Z"
        fill={shieldFill}
        stroke={shieldStroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Subtle Inner Hairline Crest */}
      <path
        d="M32 8L50 15V31.2C50 42 42 50.4 32 54.6C22 50.4 14 42 14 31.2V15L32 8Z"
        stroke={goldAccent}
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinejoin="round"
      />

      {/* Precision Medical Syringe (Vertical Axis) */}
      {/* Plunger Thumb Rest & Rod */}
      <line x1="27" y1="13.5" x2="37" y2="13.5" stroke={needleColor} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="32" y1="13.5" x2="32" y2="19" stroke={needleColor} strokeWidth="2" strokeLinecap="round" />
      {/* Finger Flange */}
      <line x1="25.5" y1="19" x2="38.5" y2="19" stroke={needleColor} strokeWidth="2.2" strokeLinecap="round" />
      {/* Syringe Barrel */}
      <rect
        x="28.5"
        y="19"
        width="7"
        height="19"
        rx="1.2"
        fill={light ? '#181A1F' : '#FAF8F5'}
        stroke={needleColor}
        strokeWidth="1.8"
      />
      {/* Barrel Calibration Marks */}
      <line x1="29.5" y1="24" x2="32" y2="24" stroke={goldAccent} strokeWidth="1.2" />
      <line x1="29.5" y1="28.5" x2="32" y2="28.5" stroke={goldAccent} strokeWidth="1.2" />
      <line x1="29.5" y1="33" x2="32" y2="33" stroke={goldAccent} strokeWidth="1.2" />
      {/* Needle Hub & Fine Needle */}
      <path d="M30 38H34L33 41.5H31L30 38Z" fill={needleColor} />
      <line x1="32" y1="41.5" x2="32" y2="50.5" stroke={needleColor} strokeWidth="1.6" strokeLinecap="round" />

      {/* Coiled Asclepius Serpent Around the Syringe */}
      <path
        d="M36.5 18.5C40.5 19.5 41.5 23.5 36.5 25.5C31.5 27.5 24 27.5 24 31.5C24 35.5 39 35 39 39C39 42.5 29.5 43.5 26 46.5"
        stroke={tealAccent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Serpent Highlight Spine */}
      <path
        d="M36.5 18.5C40.5 19.5 41.5 23.5 36.5 25.5C31.5 27.5 24 27.5 24 31.5C24 35.5 39 35 39 39C39 42.5 29.5 43.5 26 46.5"
        stroke={goldAccent}
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      {/* Serpent Head (Top-Left Facing Syringe) */}
      <circle cx="26" cy="20.5" r="2.2" fill={tealAccent} />
      <path d="M26 20.5C24.5 22 25 24.5 28 25.5" stroke={tealAccent} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="25.3" cy="20" r="0.6" fill="#FFFFFF" />
    </svg>
  );
};

export const BrandLogoVasquez = BrandLogoCastellanos;
