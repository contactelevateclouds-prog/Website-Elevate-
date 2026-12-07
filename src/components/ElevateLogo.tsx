import React from 'react';

interface ElevateLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const ElevateLogo: React.FC<ElevateLogoProps> = ({
  variant = 'light',
  className = '',
}) => {
  const isDarkBg = variant === 'dark';
  const darkColor = isDarkBg ? '#E2E8F0' : '#0B0F14';
  const wordmarkDarkColor = isDarkBg ? '#FFFFFF' : '#0B0F14';
  const gradId = isDarkBg ? 'elevateCloudGradDark' : 'elevateCloudGradLight';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        className="h-9 w-auto shrink-0"
        viewBox="0 0 130 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="12" y1="70" x2="115" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#088488" />
            <stop offset="52%" stopColor="#088488" />
            <stop offset="68%" stopColor={darkColor} />
            <stop offset="100%" stopColor={darkColor} />
          </linearGradient>
        </defs>

        {/* Outer Cloud Frame */}
        <path
          d="M36 74C20 74 11 62 12 48C13 37 20 29 29 27C34 15 47 7 63 7C80 7 93 17 97 30C110 31 119 41 118 54C117 65 107 74 93 74H36Z"
          stroke={`url(#${gradId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Teal Network Mesh */}
        <g stroke="#088488" strokeWidth="1.6" strokeOpacity="0.92">
          <line x1="25" y1="45" x2="36" y2="33" />
          <line x1="36" y1="33" x2="48" y2="41" />
          <line x1="36" y1="33" x2="45" y2="22" />
          <line x1="25" y1="45" x2="42" y2="56" />
          <line x1="42" y1="56" x2="48" y2="41" />
          <line x1="48" y1="41" x2="65" y2="34" />
          <line x1="45" y1="22" x2="64" y2="20" />
          <line x1="48" y1="41" x2="55" y2="55" />
        </g>

        {/* Secondary Network Mesh */}
        <g stroke={darkColor} strokeWidth="1.6" strokeOpacity="0.88">
          <line x1="65" y1="34" x2="64" y2="20" />
          <line x1="65" y1="34" x2="82" y2="24" />
          <line x1="65" y1="34" x2="86" y2="44" />
          <line x1="65" y1="34" x2="60" y2="57" />
          <line x1="60" y1="57" x2="77" y2="66" />
          <line x1="77" y1="66" x2="94" y2="55" />
          <line x1="86" y1="44" x2="94" y2="55" />
          <line x1="86" y1="44" x2="104" y2="40" />
        </g>

        {/* Teal Nodes */}
        <circle cx="25" cy="45" r="4.2" fill="#088488" />
        <circle cx="36" cy="33" r="3.8" fill="#088488" />
        <circle cx="48" cy="41" r="4.5" fill="#088488" />
        <circle cx="45" cy="22" r="3.6" fill="#088488" />
        <circle cx="42" cy="56" r="4.6" fill="#088488" />
        <circle cx="55" cy="55" r="3.5" fill="#088488" />
        <circle cx="64" cy="20" r="5.6" fill="#088488" />

        {/* Secondary Nodes */}
        <circle cx="65" cy="34" r="6" fill={darkColor} />
        <circle cx="82" cy="24" r="4.4" fill={darkColor} />
        <circle cx="86" cy="44" r="4.2" fill={darkColor} />
        <circle cx="60" cy="57" r="4" fill={darkColor} />
        <circle cx="77" cy="66" r="5.2" fill={darkColor} />
        <circle cx="94" cy="55" r="5.8" fill={darkColor} />
        <circle cx="104" cy="40" r="4.3" fill={darkColor} />
      </svg>

      <span className="font-display text-xl font-extrabold tracking-tight leading-none">
        <span className="text-[#088488]">Elevate</span>
        <span style={{ color: wordmarkDarkColor }}>clouds</span>
      </span>
    </span>
  );
};
