"use client";

export function MonochromeStudySvg() {
  return (
    <svg
      viewBox="0 0 480 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Monochrome architectural light and shadow study"
      className="h-full w-full object-cover"
    >
      <defs>
        <linearGradient id="lightShaft" x1="80" y1="0" x2="360" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4F4F2" stopOpacity="0.22" />
          <stop offset="48%" stopColor="#F4F4F2" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pillarShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E1E20" />
          <stop offset="100%" stopColor="#0D0D0E" />
        </linearGradient>
        <linearGradient id="wallPlane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A1A1C" />
          <stop offset="100%" stopColor="#0B0B0C" />
        </linearGradient>
      </defs>

      {/* Matte Canvas Base */}
      <rect width="480" height="600" fill="#0B0B0C" />

      {/* Distant Architectural Plane */}
      <polygon points="0,0 320,0 240,600 0,600" fill="url(#wallPlane)" />

      {/* Diagonal Gallery Light Shaft */}
      <polygon points="150,0 440,0 295,600 40,600" fill="url(#lightShaft)" />

      {/* Brutalist Concrete Columns */}
      <rect x="64" y="0" width="44" height="600" fill="url(#pillarShade)" />
      <line x1="108" y1="0" x2="108" y2="600" stroke="#F4F4F2" strokeOpacity="0.16" strokeWidth="1" />

      <rect x="196" y="72" width="68" height="528" fill="#131315" />
      <line x1="196" y1="72" x2="196" y2="600" stroke="#F4F4F2" strokeOpacity="0.24" strokeWidth="1" />
      <line x1="264" y1="72" x2="264" y2="600" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />

      {/* Recessed Arch / Aperture Geometry */}
      <rect x="292" y="132" width="128" height="316" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
      <polygon points="292,132 420,132 372,220 292,220" fill="#F4F4F2" fillOpacity="0.1" />
      <polygon points="292,220 372,220 372,448 292,448" fill="#F4F4F2" fillOpacity="0.03" />

      {/* Crisp Horizon & Perspective Hairlines */}
      <line x1="0" y1="72" x2="480" y2="72" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
      <line x1="0" y1="448" x2="480" y2="448" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />
      <line x1="108" y1="448" x2="480" y2="188" stroke="#F4F4F2" strokeOpacity="0.14" strokeWidth="1" />

      {/* Minimal Architectural Registration Marks */}
      <g stroke="#F4F4F2" strokeOpacity="0.32" strokeWidth="1">
        <line x1="28" y1="28" x2="44" y2="28" />
        <line x1="28" y1="28" x2="28" y2="44" />
        <line x1="436" y1="28" x2="452" y2="28" />
        <line x1="452" y1="28" x2="452" y2="44" />
        <line x1="28" y1="572" x2="44" y2="572" />
        <line x1="28" y1="556" x2="28" y2="572" />
      </g>

      {/* Subtle Architectural Index Label */}
      <text
        x="36"
        y="56"
        fill="#66666B"
        fontSize="9"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="2"
      >
        FIG.00 / LIGHT &amp; STRUCTURE
      </text>
    </svg>
  );
}
