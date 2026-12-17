import React, { useState } from 'react';

interface LogoProps {
  variant?: 'full' | 'icon';
  tone?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  tone = 'dark',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const src =
    variant === 'icon'
      ? tone === 'light'
        ? '/logo/redfox-icon-light.png'
        : '/logo/redfox-icon-dark.png'
      : tone === 'light'
        ? '/logo/redfox-full-light.png'
        : '/logo/redfox-full-dark.png';

  const dimensions =
    variant === 'icon'
      ? { width: 72, height: 72 }
      : { width: 198, height: 78 };

  if (imgFailed) {
    const textFill = tone === 'light' ? '#FAF9F7' : '#0B0A0A';
    if (variant === 'icon') {
      return (
        <svg
          viewBox="0 0 64 64"
          width={40}
          height={40}
          aria-label="RedFox"
          role="img"
          className={`h-8 md:h-10 w-auto shrink-0 select-none ${className}`}
        >
          <circle cx="32" cy="32" r="22" fill="none" stroke="#901C20" strokeWidth="8" />
          <path
            d="M23 24L27 16L32 22L37 16L41 24L44 33L32 42L20 33L23 24Z"
            fill={textFill}
          />
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 180 54"
        width={132}
        height={40}
        aria-label="RedFox"
        role="img"
        className={`h-8 md:h-10 w-auto shrink-0 select-none ${className}`}
      >
        <text
          x="10"
          y="46"
          transform="rotate(-90 10 46)"
          fill={textFill}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="11"
          fontWeight="600"
          letterSpacing="2"
        >
          RED
        </text>
        <text
          x="22"
          y="45"
          fill={textFill}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="44"
          fontWeight="800"
        >
          F
        </text>
        <circle cx="80" cy="27" r="17" fill="none" stroke="#901C20" strokeWidth="9" />
        <text
          x="108"
          y="45"
          fill={textFill}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="44"
          fontWeight="800"
        >
          X
        </text>
      </svg>
    );
  }

  return (
    <img
      src={src}
      alt="RedFox"
      width={dimensions.width}
      height={dimensions.height}
      onError={() => setImgFailed(true)}
      decoding="async"
      className={`h-8 md:h-10 w-auto object-contain shrink-0 select-none transition-opacity duration-300 ${className}`}
    />
  );
};
