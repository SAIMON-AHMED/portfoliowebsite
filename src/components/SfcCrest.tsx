import React from "react";

export const SfcCrest: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="St. Francis College Crest"
  >
    <path
      d="M18 2L32 7.5V17.5C32 25.5 25.8 31.8 18 34C10.2 31.8 4 25.5 4 17.5V7.5L18 2Z"
      fill="#002D72"
      stroke="#C8102E"
      strokeWidth="2.2"
    />
    <path d="M18 4.5V31.4C24.2 29.5 29.5 24.2 29.5 17.5V9.2L18 4.5Z" fill="#001F52" />
    <text
      x="18"
      y="21"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="9.5"
      fontWeight="800"
      fontFamily="Plus Jakarta Sans, sans-serif"
      letterSpacing="0.5"
    >
      SFC
    </text>
  </svg>
);
