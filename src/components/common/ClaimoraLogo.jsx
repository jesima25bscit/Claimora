import React, { useId } from 'react';

export function ClaimoraLogo({
  size = 44,
  className = '',
  withWordmark = false,
  tagline = 'Consumer Legal Awareness',
  tone = 'default',
}) {
  const gradId = `claimora-shield-${useId().replace(/:/g, '')}`;
  const emblem = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`claimora-logo-svg${className ? ` ${className}` : ''}`}
      role={withWordmark ? undefined : 'img'}
      aria-hidden={withWordmark ? 'true' : undefined}
      aria-label={withWordmark ? undefined : 'Claimora logo'}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10"
          y1="6"
          x2="54"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2B7DE9" />
          <stop offset="0.55" stopColor="#174C8C" />
          <stop offset="1" stopColor="#0B1F3D" />
        </linearGradient>
      </defs>
      <path
        d="M32 3L56 11.5V30.5C56 46 45.5 56.5 32 61.5C18.5 56.5 8 46 8 30.5V11.5L32 3Z"
        fill={`url(#${gradId})`}
        stroke="#BDE0FF"
        strokeOpacity="0.65"
        strokeWidth="2"
      />
      <path
        d="M32 8.5L50.5 15V30.5C50.5 42.7 42.2 51.3 32 55.6C21.8 51.3 13.5 42.7 13.5 30.5V15L32 8.5Z"
        stroke="#93CBFF"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />
      <circle cx="32" cy="17.5" r="2.5" fill="#E3F2FF" />
      <rect x="30.5" y="20" width="3" height="23" rx="1.5" fill="#FFFFFF" />
      <path
        d="M23.5 46.5H40.5"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M16.5 24.5H47.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M17 24.5L12.5 33.5M17 24.5L21.5 33.5"
        stroke="#E3F2FF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10 33.5H24C23.4 37.8 20.6 40 17 40C13.4 40 10.6 37.8 10 33.5Z"
        fill="#7CC2FF"
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M47 24.5L42.5 33.5M47 24.5L51.5 33.5"
        stroke="#E3F2FF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M40 33.5H54C53.4 37.8 50.6 40 47 40C43.4 40 40.6 37.8 40 33.5Z"
        fill="#7CC2FF"
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (!withWordmark) return emblem;

  return (
    <span className={`logo-lockup${tone === 'light' ? ' logo-lockup-light' : ''}`}>
      {emblem}
      <span className="logo-wordmark-group">
        <span className="logo-wordmark">Claimora</span>
        {tagline ? <span className="logo-tagline">{tagline}</span> : null}
      </span>
    </span>
  );
}
