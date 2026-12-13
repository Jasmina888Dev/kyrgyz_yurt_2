import React from 'react';

export const OrnamentDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-[#986B45]/30" />
    <svg width="72" height="18" viewBox="0 0 72 18" fill="none" className="text-[#963E32] shrink-0">
      <path
        d="M36 2C33 2 31 4.5 31 7.2C31 9.5 32.8 11 34.5 11C35.8 11 36 10 36 9C36 10 36.2 11 37.5 11C39.2 11 41 9.5 41 7.2C41 4.5 39 2 36 2Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M36 16L31 12.5H41L36 16Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M27 9C22 9 20 4 15 4C11.5 4 9.5 6.5 11 9C12 10.7 14.5 10.5 15 9M45 9C50 9 52 4 57 4C60.5 4 62.5 6.5 61 9C60 10.7 57.5 10.5 57 9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="4" cy="9" r="1.5" fill="currentColor" />
      <circle cx="68" cy="9" r="1.5" fill="currentColor" />
    </svg>
    <span className="h-px flex-1 bg-[#986B45]/30" />
  </div>
);

export const TundukEmblem: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 44,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="2.4" />
    <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
    <path d="M12 22C22 28 42 28 52 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M9 32C21 37 43 37 55 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 42C22 46 42 46 52 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M22 12C28 22 28 42 22 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M32 9C37 21 37 43 32 55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M42 12C46 22 46 42 42 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const OrnamentMotifIcon: React.FC<{ index: number; className?: string }> = ({
  index,
  className = '',
}) => {
  switch (index) {
    case 0:
      // Kochkor Muyuz (Ram's Horn)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M40 58V28M40 30C33 20 20 18 16 27C13 34 20 42 27 38C30 36 29 31 25 31M40 30C47 20 60 18 64 27C67 34 60 42 53 38C50 36 51 31 55 31"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M28 58H52"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 1:
      // Tumarcha (Protective Triangle)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <polygon
            points="40,14 66,58 14,58"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <polygon
            points="40,26 54,51 26,51"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="43" r="3.5" fill="currentColor" />
        </svg>
      );
    case 2:
      // Kyyal (Flowing Scrollwork)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 54C20 40 30 36 36 26C40 19 49 16 55 21C60 26 57 35 50 35C45 35 44 29 48 27"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M26 58C35 52 44 50 56 54C63 56 67 51 64 45C61 40 54 41 53 46"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      // Karga Tyrmak (Crow's Claw)
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M40 62V26M40 26L22 18M40 26L58 18M40 42L24 38M40 42L56 38"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="16" r="3" fill="currentColor" />
        </svg>
      );
  }
};
