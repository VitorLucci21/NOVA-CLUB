import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  variant?: 'white' | 'black' | 'silver';
  showText?: boolean;
}

export const LogoIcon: React.FC<LogoProps> = ({ 
  className = '', 
  size = 40, 
  variant = 'white' 
}) => {
  // Color presets matching the palette: Absolute black, Pure white, and Metallic fine silver gradient
  const getColors = () => {
    switch (variant) {
      case 'black':
        return {
          stroke: '#000000',
          fill: '#000000',
          text: '#000000',
          gradientId: 'blackGrad',
        };
      case 'silver':
        return {
          stroke: 'url(#silverGrad)',
          fill: 'url(#silverGrad)',
          text: '#E2E8F0',
          gradientId: 'silverGrad',
        };
      case 'white':
      default:
        return {
          stroke: '#FFFFFF',
          fill: '#FFFFFF',
          text: '#FFFFFF',
          gradientId: 'whiteGrad',
        };
    }
  };

  const colors = getColors();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`inline-block shrink-0 ${className}`}
      aria-label="NOVA CLUB© logo"
    >
      <defs>
        {/* Silver gradient for a highly polished metallic look */}
        <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94A3B8" />   {/* Light slate grey */}
          <stop offset="25%" stopColor="#F1F5F9" />  {/* Metallic white reflection */}
          <stop offset="50%" stopColor="#CBD5E1" />  {/* Brushed silver */}
          <stop offset="75%" stopColor="#64748B" />  {/* Matte steel */}
          <stop offset="100%" stopColor="#E2E8F0" /> {/* Platinum finish */}
        </linearGradient>

        <linearGradient id="whiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        
        <linearGradient id="blackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1A1A1A" />
          <stop offset="100%" stopColor="#000000" />
        </linearGradient>
      </defs>

      {/* Outer Square Shield - precisely 8px thickness in a 100x100 canvas */}
      <rect
        x="8"
        y="8"
        width="84"
        height="84"
        rx="2"
        fill="none"
        stroke={variant === 'silver' ? 'url(#silverGrad)' : colors.stroke}
        strokeWidth="7"
      />

      {/* Styled minimal Eagle logo head facing left */}
      <path
        d="M 84,80 
           C 80,72 74,62 66,54
           C 62,50 56,47 50,47
           L 46,47
           C 40,47 34,44 32,38
           C 31,34 33,30 38,28
           C 44,25 48,26 50,28
           C 51,29 52,28 51,27
           C 47,21 38,18 30,22
           C 16,30 14,40 18,48
           C 20,52 24,54 28,54
           C 30,54 36,51 40,50
           L 44,50
           C 50,50 54,54 58,62
           C 62,69 66,76 68,80
           Z"
        fill={variant === 'silver' ? 'url(#silverGrad)' : colors.fill}
      />
      
      {/* Eye of the Eagle - stylized sharp polygonal shape */}
      <polygon
        points="32,32 36,30 38,33 34,35"
        fill={variant === 'black' ? '#FFFFFF' : '#000000'}
      />
    </svg>
  );
};

export const FullLogo: React.FC<LogoProps> = ({
  className = '',
  size = 36,
  variant = 'white',
  showText = true,
}) => {
  const getTextColor = () => {
    switch (variant) {
      case 'black':
        return 'text-black';
      case 'silver':
      case 'white':
      default:
        return 'text-white';
    }
  };

  const textColor = getTextColor();

  return (
    <div className={`flex items-center select-none ${className}`}>
      {showText && (
        <div 
          className={`flex flex-col select-none uppercase tracking-normal font-sans font-bold leading-[0.88] ${textColor}`}
          style={{ fontSize: `${size * 0.45}px` }}
        >
          <span>NOVA</span>
          <span className="flex items-center gap-0.5">
            <span>CLUB</span>
            {/* Highly polished vector copyright circle-C symbol to exactly replicate the official brand identity */}
            <span 
              className="inline-flex items-center justify-center border border-current rounded-full leading-none font-sans font-bold select-none text-[0.48em] w-[1.15em] h-[1.15em] text-center"
              style={{ borderWidth: '1.2px' }}
            >
              C
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
