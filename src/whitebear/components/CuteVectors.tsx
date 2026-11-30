import React from "react";

interface VectorProps {
  size?: number;
}

/** Adorable clean geometric Coral-Pink Elephant for the Act 1 interactive trap */
export const PinkElephantIcon: React.FC<VectorProps> = ({ size = 220 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220">
    {/* Big Floppy Ears */}
    <ellipse cx={46} cy={112} rx={36} ry={50} fill="#FF85A8" stroke="#FFE4EE" strokeWidth={4} />
    <ellipse cx={48} cy={114} rx={21} ry={31} fill="#FFB3C9" />
    <ellipse cx={174} cy={112} rx={36} ry={50} fill="#FF85A8" stroke="#FFE4EE" strokeWidth={4} />
    <ellipse cx={172} cy={114} rx={21} ry={31} fill="#FFB3C9" />

    {/* Round Head */}
    <circle cx={110} cy={104} r={62} fill="#FF6B93" stroke="#FFE4EE" strokeWidth={4} />

    {/* Rosy Cheeks */}
    <circle cx={72} cy={118} r={10} fill="#FFB3C9" opacity={0.75} />
    <circle cx={148} cy={118} r={10} fill="#FFB3C9" opacity={0.75} />

    {/* Bright Happy Eyes */}
    <circle cx={88} cy={96} r={7.5} fill="#1A2C4A" />
    <circle cx={85.5} cy={93.5} r={2.5} fill="#FFFFFF" />
    <circle cx={132} cy={96} r={7.5} fill="#1A2C4A" />
    <circle cx={129.5} cy={93.5} r={2.5} fill="#FFFFFF" />

    {/* Cute Little White Tusks */}
    <path d="M78 130 Q74 150 86 154 Q88 140 90 132 Z" fill="#FFFFFF" />
    <path d="M142 130 Q146 150 134 154 Q132 140 130 132 Z" fill="#FFFFFF" />

    {/* Playful Curled Trunk */}
    <path
      d="M96 116 C96 146 98 178 122 178 C138 178 144 166 138 156 C133 148 122 152 122 159 C122 162 114 162 114 148 L114 116 Z"
      fill="#FF85A8"
      stroke="#FFE4EE"
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </svg>
);

/** Crisp Polar Snow-White Bear Head (scales cleanly from 42px mini badge to 220px hero) */
export const PolarBearIcon: React.FC<VectorProps & { highlight?: boolean }> = ({
  size = 180,
  highlight = true,
}) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    {/* Fluffy Round Ears */}
    <circle cx={46} cy={52} r={24} fill="#FFFFFF" stroke="#CBE7FF" strokeWidth={4} />
    <circle cx={46} cy={52} r={12} fill="#BAE0FF" />
    <circle cx={154} cy={52} r={24} fill="#FFFFFF" stroke="#CBE7FF" strokeWidth={4} />
    <circle cx={154} cy={52} r={12} fill="#BAE0FF" />

    {/* Polar Bear Head */}
    <ellipse
      cx={100}
      cy={108}
      rx={68}
      ry={62}
      fill="#FFFFFF"
      stroke={highlight ? "#7DD3FC" : "#CBE7FF"}
      strokeWidth={4.5}
    />

    {/* Soft Snout Oval */}
    <ellipse cx={100} cy={126} rx={28} ry={22} fill="#E6F3FF" />

    {/* Rosy Arctic Cheeks */}
    <circle cx={58} cy={118} r={9} fill="#FFA3BD" opacity={0.5} />
    <circle cx={142} cy={118} r={9} fill="#FFA3BD" opacity={0.5} />

    {/* Button Eyes */}
    <circle cx={74} cy={98} r={7} fill="#162A47" />
    <circle cx={72} cy={95.5} r={2.2} fill="#FFFFFF" />
    <circle cx={126} cy={98} r={7} fill="#162A47" />
    <circle cx={124} cy={95.5} r={2.2} fill="#FFFFFF" />

    {/* Dark Nose & Gentle Smile */}
    <ellipse cx={100} cy={117} rx={11} ry={7.5} fill="#162A47" />
    <path
      d="M90 130 Q100 138 110 130"
      fill="none"
      stroke="#162A47"
      strokeWidth={3.8}
      strokeLinecap="round"
    />
  </svg>
);

/** Cheerful Warm-Red Compact Car (Harvard's classic "Red Volkswagen" replacement thought!) */
export const RedCarIcon: React.FC<VectorProps> = ({ size = 210 }) => (
  <svg width={size} height={size * 0.68} viewBox="0 0 240 164">
    {/* Soft Ground Shadow */}
    <ellipse cx={120} cy={142} rx={92} ry={12} fill="rgba(16, 32, 56, 0.45)" />

    {/* Car Upper Cabin */}
    <path
      d="M62 76 C70 38 96 26 124 26 C154 26 176 40 186 76 Z"
      fill="#FF5C77"
      stroke="#FFE4EC"
      strokeWidth={4}
    />

    {/* Bright Sky-Blue Windows */}
    <path d="M74 72 C80 46 98 38 116 38 L116 72 Z" fill="#BAE6FD" />
    <path d="M126 38 C146 38 164 48 172 72 L126 72 Z" fill="#BAE6FD" />

    {/* Car Lower Body */}
    <rect
      x={26}
      y={72}
      width={188}
      height={52}
      rx={22}
      fill="#FF5C77"
      stroke="#FFE4EC"
      strokeWidth={4}
    />

    {/* Headlight Glow */}
    <circle cx={202} cy={96} r={9} fill="#FFF1A8" />
    <rect x={32} y={90} width={12} height={12} rx={4} fill="#FFD166" />

    {/* Wheels */}
    <circle cx={72} cy={124} r={22} fill="#182C49" stroke="#E6F3FF" strokeWidth={4} />
    <circle cx={72} cy={124} r={9} fill="#BAE6FD" />
    <circle cx={168} cy={124} r={22} fill="#182C49" stroke="#E6F3FF" strokeWidth={4} />
    <circle cx={168} cy={124} r={9} fill="#BAE6FD" />
  </svg>
);
