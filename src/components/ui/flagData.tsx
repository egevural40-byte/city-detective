import React from 'react';

export const FLAG_DATA: Record<string, () => React.ReactNode> = {
  JP: () => (
    <>
      <rect width="30" height="20" fill="#F8FAFC" />
      <circle cx="15" cy="10" r="5.5" fill="#BC002D" />
    </>
  ),
  IE: () => (
    <>
      <rect width="10" height="20" fill="#169B62" />
      <rect x="10" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" width="10" height="20" fill="#FF883E" />
    </>
  ),
  CI: () => (
    <>
      <rect width="10" height="20" fill="#F77F00" />
      <rect x="10" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" width="10" height="20" fill="#009E60" />
    </>
  ),
  RO: () => (
    <>
      <rect width="10" height="20" fill="#0047AB" />
      <rect x="10" width="10" height="20" fill="#FCD116" />
      <rect x="20" width="10" height="20" fill="#CE1126" />
    </>
  ),
  TD: () => (
    <>
      <rect width="10" height="20" fill="#002664" />
      <rect x="10" width="10" height="20" fill="#FECB00" />
      <rect x="20" width="10" height="20" fill="#C60C30" />
    </>
  ),
  ID: () => (
    <>
      <rect width="30" height="10" fill="#CE1126" />
      <rect y="10" width="30" height="10" fill="#FFFFFF" />
    </>
  ),
  CH: () => (
    <>
      <rect width="30" height="20" fill="#D52B1E" />
      <rect x="12.5" y="4" width="5" height="12" fill="#FFFFFF" />
      <rect x="9" y="7.5" width="12" height="5" fill="#FFFFFF" />
    </>
  ),
  GB: () => (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFF" strokeWidth="4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="2" />
      <path d="M15,0 V20 M0,10 H30" stroke="#FFF" strokeWidth="6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.2" />
    </>
  ),
  AU: () => (
    <>
      <rect width="30" height="20" fill="#012169" />
      <g transform="scale(0.5)">
        <rect width="30" height="20" fill="#012169" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFF" strokeWidth="4" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="2" />
        <path d="M15,0 V20 M0,10 H30" stroke="#FFF" strokeWidth="6" />
        <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.2" />
      </g>
      <g fill="#FFFFFF">
        <circle cx="7.5" cy="14.5" r="1.8" />
        <circle cx="22.5" cy="4.2" r="1.05" />
        <circle cx="26.2" cy="8.2" r="1.05" />
        <circle cx="19.5" cy="9.2" r="1.05" />
        <circle cx="22.5" cy="15.2" r="1.15" />
        <circle cx="24.2" cy="11.6" r="0.65" />
      </g>
    </>
  ),
  NZ: () => (
    <>
      <rect width="30" height="20" fill="#00247D" />
      <g transform="scale(0.5)">
        <rect width="30" height="20" fill="#00247D" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFF" strokeWidth="4" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#CC142B" strokeWidth="2" />
        <path d="M15,0 V20 M0,10 H30" stroke="#FFF" strokeWidth="6" />
        <path d="M15,0 V20 M0,10 H30" stroke="#CC142B" strokeWidth="3.2" />
      </g>
      <g fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.65">
        <circle cx="22.5" cy="4.4" r="1.1" />
        <circle cx="26.1" cy="8.4" r="1.0" />
        <circle cx="19.2" cy="9.3" r="1.05" />
        <circle cx="22.5" cy="15.2" r="1.25" />
      </g>
    </>
  ),
  NP: () => (
    <>
      <rect width="30" height="20" fill="#131F36" />
      <path
        d="M8,2 L22,9.5 L13.5,9.5 L23,18 L8,18 Z"
        fill="#DC143C"
        stroke="#003893"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="7.2" r="1.5" fill="#FFFFFF" />
      <circle cx="12.5" cy="14" r="1.9" fill="#FFFFFF" />
    </>
  ),
};
