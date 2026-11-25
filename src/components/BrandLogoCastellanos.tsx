import React from 'react';

interface BrandLogoCastellanosProps {
  className?: string;
  light?: boolean;
  size?: number;
}

export const BrandLogoCastellanos: React.FC<BrandLogoCastellanosProps> = ({
  className = 'w-9 h-9',
  light = false,
  size = 38,
}) => {
  const primaryColor = light ? '#FFFFFF' : '#0F2942';
  const accentColor = '#0D9488';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
      role="img"
      aria-label="Clínica Castellanos"
    >
      {/* Precision Medical Shield */}
      <path
        d="M20 3L35 8.5V20C35 29 28.5 35 20 38C11.5 35 5 29 5 20V8.5L20 3Z"
        fill={light ? '#0F2942' : '#FFFFFF'}
        stroke={primaryColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Medical Cross Graphic */}
      <rect x="18" y="11" width="4" height="18" rx="1.5" fill={accentColor} />
      <rect x="11" y="18" width="18" height="4" rx="1.5" fill={accentColor} />
      {/* Precision Central Anchor */}
      <circle cx="20" cy="20" r="2.2" fill={light ? '#FFFFFF' : '#0F2942'} />
    </svg>
  );
};

export const BrandLogoVasquez = BrandLogoCastellanos;
