import React from 'react';

export function DecorativePattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.03]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="heritage-pattern"
          x="0"
          y="0"
          width="100"
          height="100"
          patternUnits="userSpaceOnUse"
        >
          {/* Mandala-like circles */}
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
          
          {/* Decorative petals */}
          <path
            d="M 50 20 Q 60 30 50 40 Q 40 30 50 20 Z"
            fill="currentColor"
            opacity="0.5"
          />
          <path
            d="M 80 50 Q 70 60 60 50 Q 70 40 80 50 Z"
            fill="currentColor"
            opacity="0.5"
          />
          <path
            d="M 50 80 Q 40 70 50 60 Q 60 70 50 80 Z"
            fill="currentColor"
            opacity="0.5"
          />
          <path
            d="M 20 50 Q 30 40 40 50 Q 30 60 20 50 Z"
            fill="currentColor"
            opacity="0.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#heritage-pattern)" />
    </svg>
  );
}
