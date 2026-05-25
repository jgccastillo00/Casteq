import React from "react";

interface CompanyLogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export default function CompanyLogo({ className, ...props }: CompanyLogoProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        {/* Core Tooth shape defined pointing right (0 degrees) relative to center x=256, y=276 */}
        <path
          id="gear-tooth"
          d="M 390,236 L 444,248 A 6,6 0 0 1 450,254 L 450,298 A 6,6 0 0 1 444,304 L 390,316 Z"
        />

        {/* Master Cutout Mask for punching out the center and RJ45 top slots */}
        <mask id="company-logo-mask">
          {/* Default filled space */}
          <rect x="0" y="0" width="512" height="512" fill="white" />
          
          {/* Center hollow circle (punched out of gear structure) */}
          <circle cx="256" cy="276" r="105" fill="black" />
          
          {/* 8 vertical notches cut out from the top RJ45 head block */}
          <rect x="210" y="68" width="5" height="18" rx="1.5" fill="black" />
          <rect x="222" y="68" width="5" height="18" rx="1.5" fill="black" />
          <rect x="234" y="68" width="5" height="18" rx="1.5" fill="black" />
          <rect x="246" y="68" width="5" height="18" rx="1.5" fill="black" />
          <rect x="258" y="68" width="5" height="18" rx="1.5" fill="black" />
          <rect x="270" y="68" width="5" height="18" rx="1.5" fill="black" />
          <rect x="282" y="68" width="5" height="18" rx="1.5" fill="black" />
          <rect x="294" y="68" width="5" height="18" rx="1.5" fill="black" />
        </mask>
      </defs>

      {/* Main Gear & RJ45 structure styled with master mask applied */}
      <g mask="url(#company-logo-mask)">
        {/* Hub main ring base (outer boundary matches R=145) */}
        <circle cx="256" cy="276" r="145" />

        {/* Top RJ45 Head Connector Housing block */}
        <path d="M 196,136 L 196,84 A 6,6 0 0 1 202,78 L 310,78 A 6,6 0 0 1 316,84 L 316,136 Z" />

        {/* 7 Outer standard gear teeth rotated around (256, 276) */}
        <g transform="rotate(45, 256, 276)"><use href="#gear-tooth" /></g>
        <g transform="rotate(90, 256, 276)"><use href="#gear-tooth" /></g>
        <g transform="rotate(135, 256, 276)"><use href="#gear-tooth" /></g>
        <g transform="rotate(180, 256, 276)"><use href="#gear-tooth" /></g>
        <g transform="rotate(225, 256, 276)"><use href="#gear-tooth" /></g>
        <g transform="rotate(270, 256, 276)"><use href="#gear-tooth" /></g>
        <g transform="rotate(315, 256, 276)"><use href="#gear-tooth" /></g>
      </g>

      {/* Center Technical Emblem Silhouette (Inside hollow circle R=105) */}
      <g>
        {/* 1. Thick Base block at the bottom */}
        <rect x="186" y="322" width="140" height="20" rx="2" />

        {/* 2. Thin horizontal plate above the base */}
        <rect x="211" y="306" width="90" height="6" rx="1" />

        {/* 3. Tapered center engineering trapezoid tower */}
        <polygon points="222,298 290,298 276,222 236,222" />

        {/* 4. Small upper coupling/head cap on top of the tower */}
        <rect x="241" y="212" width="30" height="6" rx="1" />
      </g>
    </svg>
  );
}
