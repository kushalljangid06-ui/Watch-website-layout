interface HorologicalPlateProps {
  plateId: string;
  alt: string;
  className?: string;
}

function WatchBackdrop({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full block"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={title}
    >
      <defs>
        <radialGradient id={`velvet-${subtitle.replace(/\W+/g, '')}`} cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor="#3B1B26" />
          <stop offset="55%" stopColor="#220F16" />
          <stop offset="100%" stopColor="#12070B" />
        </radialGradient>
        <linearGradient id="brass-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2D799" />
          <stop offset="50%" stopColor="#E6C27A" />
          <stop offset="100%" stopColor="#A67C37" />
        </linearGradient>
        <linearGradient id="rose-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0BDA8" />
          <stop offset="48%" stopColor="#D89275" />
          <stop offset="100%" stopColor="#8E4E39" />
        </linearGradient>
        <linearGradient id="steel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E3E6EA" />
          <stop offset="45%" stopColor="#A9B2BC" />
          <stop offset="100%" stopColor="#65707B" />
        </linearGradient>
        <linearGradient id="tantalum-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8898AD" />
          <stop offset="50%" stopColor="#52627A" />
          <stop offset="100%" stopColor="#2A3546" />
        </linearGradient>
        <radialGradient id="journe-blue" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#2C73B8" />
          <stop offset="60%" stopColor="#13457A" />
          <stop offset="100%" stopColor="#082442" />
        </radialGradient>
        <radialGradient id="oak-blue" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#4A5F75" />
          <stop offset="65%" stopColor="#2C3B4D" />
          <stop offset="100%" stopColor="#1B2531" />
        </radialGradient>
        <radialGradient id="silver-dial" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FAF6EE" />
          <stop offset="65%" stopColor="#E7E1D5" />
          <stop offset="100%" stopColor="#CBC3B4" />
        </radialGradient>
        <filter id="watch-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#070204" floodOpacity="0.72" />
        </filter>
      </defs>
      <rect width="400" height="300" fill={`url(#velvet-${subtitle.replace(/\W+/g, '')})`} />
      {/* Subtle archival salon framing lines */}
      <rect x="14" y="14" width="372" height="272" fill="none" stroke="#E6C27A" strokeOpacity="0.14" strokeWidth="1" />
      <line x1="200" y1="14" x2="200" y2="28" stroke="#E6C27A" strokeOpacity="0.3" />
      <line x1="200" y1="272" x2="200" y2="286" stroke="#E6C27A" strokeOpacity="0.3" />
      <line x1="14" y1="150" x2="28" y2="150" stroke="#E6C27A" strokeOpacity="0.3" />
      <line x1="372" y1="150" x2="386" y2="150" stroke="#E6C27A" strokeOpacity="0.3" />
      {/* Fine horizontal velvet weave hints */}
      <ellipse cx="200" cy="240" rx="145" ry="26" fill="#0B0407" opacity="0.45" />
      <g filter="url(#watch-shadow)">{children}</g>
      <text
        x="26"
        y="274"
        fill="#E6C27A"
        fillOpacity="0.58"
        fontSize="8.5"
        fontFamily="Space Mono, monospace"
        letterSpacing="1.6"
      >
        {subtitle.toUpperCase()}
      </text>
      <text
        x="374"
        y="274"
        textAnchor="end"
        fill="#D4B8BF"
        fillOpacity="0.48"
        fontSize="8.5"
        fontFamily="Space Mono, monospace"
        letterSpacing="1.2"
      >
        ARCHIVAL PLATE
      </text>
    </svg>
  );
}

function RoyalOakPlate({ alt }: { alt: string }) {
  const ticks = Array.from({ length: 12 }, (_, i) => i);
  const boltAngles = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

  return (
    <WatchBackdrop title={alt} subtitle="Ref. 5402ST · 1972">
      {/* Integrated steel bracelet top & bottom */}
      <polygon points="164,22 236,22 246,74 154,74" fill="url(#steel-grad)" stroke="#3D4650" strokeWidth="1" />
      <line x1="162" y1="40" x2="238" y2="40" stroke="#4D5762" strokeWidth="1.5" />
      <rect x="186" y="40" width="28" height="16" fill="#959FA9" stroke="#4D5762" strokeWidth="0.9" />
      <line x1="158" y1="58" x2="242" y2="58" stroke="#4D5762" strokeWidth="1.5" />

      <polygon points="154,226 246,226 236,278 164,278" fill="url(#steel-grad)" stroke="#3D4650" strokeWidth="1" />
      <line x1="158" y1="242" x2="242" y2="242" stroke="#4D5762" strokeWidth="1.5" />
      <rect x="186" y="242" width="28" height="16" fill="#959FA9" stroke="#4D5762" strokeWidth="0.9" />
      <line x1="162" y1="260" x2="238" y2="260" stroke="#4D5762" strokeWidth="1.5" />

      {/* Outer tonneau case */}
      <polygon
        points="152,66 248,66 276,96 276,204 248,234 152,234 124,204 124,96"
        fill="url(#steel-grad)"
        stroke="#46515C"
        strokeWidth="1.2"
      />
      {/* Hexagonal crown */}
      <rect x="275" y="139" width="12" height="22" rx="2" fill="url(#steel-grad)" stroke="#46515C" strokeWidth="1" />
      {/* Signature octagonal bezel */}
      <polygon
        points="168,78 232,78 269,115 269,185 232,222 168,222 131,185 131,115"
        fill="url(#steel-grad)"
        stroke="#2E3640"
        strokeWidth="1.6"
      />
      <polygon
        points="174,88 226,88 259,121 259,179 226,212 174,212 141,179 141,121"
        fill="#232B34"
      />
      {/* 8 white-gold hexagonal bezel bolts */}
      {boltAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 200 + Math.cos(rad) * 63;
        const cy = 150 + Math.sin(rad) * 63;
        return (
          <g key={deg} transform={`translate(${cx}, ${cy}) rotate(${deg})`}>
            <circle r="4.8" fill="#1F2730" />
            <circle r="3.6" fill="#DCE2E8" stroke="#6E7985" strokeWidth="0.6" />
            <line x1="-2.8" y1="0" x2="2.8" y2="0" stroke="#39434F" strokeWidth="0.9" />
          </g>
        );
      })}
      {/* Blue-grey Petite Tapisserie dial */}
      <circle cx="200" cy="150" r="53" fill="url(#oak-blue)" stroke="#161E27" strokeWidth="1.2" />
      <g clipPath="url(#oak-clip)" opacity="0.28">
        <defs>
          <clipPath id="oak-clip">
            <circle cx="200" cy="150" r="52" />
          </clipPath>
        </defs>
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`v-${i}`} x1={148 + i * 8} y1="95" x2={148 + i * 8} y2="205" stroke="#9CB2C9" strokeWidth="0.6" />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`h-${i}`} x1="145" y1={98 + i * 8} x2="255" y2={98 + i * 8} stroke="#9CB2C9" strokeWidth="0.6" />
        ))}
      </g>
      {/* Hour indices */}
      {ticks.map((i) => {
        if (i === 3) return null;
        const rad = ((i * 30 - 90) * Math.PI) / 180;
        const x1 = 200 + Math.cos(rad) * 40;
        const y1 = 150 + Math.sin(rad) * 40;
        const x2 = 200 + Math.cos(rad) * 48;
        const y2 = 150 + Math.sin(rad) * 48;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#FAF3E8"
            strokeWidth={i === 0 ? 3.2 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {/* Date aperture at 3 o'clock */}
      <rect x="234" y="144" width="13" height="12" rx="1" fill="#18202B" stroke="#C8CFD6" strokeWidth="0.8" />
      <text x="240.5" y="153" textAnchor="middle" fill="#FAF3E8" fontSize="7.5" fontFamily="Space Mono, monospace">
        14
      </text>
      {/* AP emblem at 6 */}
      <text x="200" y="182" textAnchor="middle" fill="#E4E9EE" fontSize="8" fontFamily="Cormorant Garamond, serif" fontWeight="700" letterSpacing="1">
        AP
      </text>
      {/* Classic 10:10 hands */}
      <line x1="200" y1="150" x2="177" y2="132" stroke="#FAF3E8" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="200" y1="150" x2="229" y2="128" stroke="#FAF3E8" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="200" cy="150" r="3" fill="#E3E6EA" stroke="#222" strokeWidth="0.6" />
    </WatchBackdrop>
  );
}

function BreguetSouscriptionPlate({ alt }: { alt: string }) {
  const numerals = ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
  const ticks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <WatchBackdrop title={alt} subtitle="Ref. 1998 · Cal. 505">
      {/* Dark plum-espresso leather strap */}
      <rect x="171" y="20" width="58" height="68" rx="4" fill="#2A1216" stroke="#5A3330" strokeWidth="1" />
      <rect x="171" y="212" width="58" height="68" rx="4" fill="#2A1216" stroke="#5A3330" strokeWidth="1" />
      {/* Slender straight lugs */}
      <rect x="163" y="64" width="9" height="28" rx="2" fill="url(#rose-grad)" />
      <rect x="228" y="64" width="9" height="28" rx="2" fill="url(#rose-grad)" />
      <rect x="163" y="208" width="9" height="28" rx="2" fill="url(#rose-grad)" />
      <rect x="228" y="208" width="9" height="28" rx="2" fill="url(#rose-grad)" />
      {/* Rose gold coin-edge case */}
      <circle cx="200" cy="150" r="76" fill="url(#rose-grad)" stroke="#753E2C" strokeWidth="1.4" />
      <rect x="275" y="142" width="10" height="16" rx="3" fill="url(#rose-grad)" stroke="#753E2C" strokeWidth="0.9" />
      <circle cx="200" cy="150" r="69" fill="#9E5E47" />
      {/* Grand feu white enamel dial */}
      <circle cx="200" cy="150" r="66" fill="#FBF8F1" stroke="#E4DAC7" strokeWidth="1" />
      <circle cx="200" cy="150" r="61" fill="none" stroke="#1E1815" strokeWidth="0.9" />
      {/* 5-minute Souscription track */}
      {ticks.map((i) => {
        const rad = ((i * 6 - 90) * Math.PI) / 180;
        const inner = i % 5 === 0 ? 55 : 58.5;
        return (
          <line
            key={i}
            x1={200 + Math.cos(rad) * inner}
            y1={150 + Math.sin(rad) * inner}
            x2={200 + Math.cos(rad) * 61}
            y2={150 + Math.sin(rad) * 61}
            stroke="#1E1815"
            strokeWidth={i % 5 === 0 ? 1.2 : 0.55}
          />
        );
      })}
      {/* Breguet Arabic numerals */}
      {numerals.map((num, idx) => {
        const rad = ((idx * 30 - 90) * Math.PI) / 180;
        const x = 200 + Math.cos(rad) * 46;
        const y = 150 + Math.sin(rad) * 46 + 3.5;
        return (
          <text
            key={num}
            x={x}
            y={y}
            textAnchor="middle"
            fill="#1D1715"
            fontSize="10.5"
            fontFamily="Cormorant Garamond, serif"
            fontWeight="700"
            fontStyle="italic"
          >
            {num}
          </text>
        );
      })}
      {/* Signature center motif */}
      <text
        x="200"
        y="128"
        textAnchor="middle"
        fill="#2B221E"
        fontSize="7"
        fontFamily="Cormorant Garamond, serif"
        letterSpacing="1.4"
        fontWeight="700"
      >
        SOUSCRIPTION
      </text>
      <text
        x="200"
        y="176"
        textAnchor="middle"
        fill="#5C4D46"
        fontSize="6"
        fontFamily="Space Mono, monospace"
        letterSpacing="1"
      >
        Nº 1998
      </text>
      {/* Single flame-blued Breguet steel pointer hand */}
      <line x1="200" y1="150" x2="160" y2="112" stroke="#183D78" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="171" cy="122.5" r="4.5" fill="none" stroke="#183D78" strokeWidth="1.6" />
      <line x1="200" y1="150" x2="213" y2="162" stroke="#183D78" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="200" cy="150" r="3.4" fill="url(#rose-grad)" stroke="#183D78" strokeWidth="0.9" />
    </WatchBackdrop>
  );
}

function Lange1815Plate({ alt }: { alt: string }) {
  const numerals = ['12', '1', '2', '', '4', '5', '6', '7', '', '9', '10', '11'];
  const railTicks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <WatchBackdrop title={alt} subtitle="Ref. 414.026 · Platinum">
      {/* Black alligator leather strap */}
      <rect x="170" y="20" width="60" height="68" rx="4" fill="#161417" stroke="#3B353A" strokeWidth="1" />
      <rect x="170" y="212" width="60" height="68" rx="4" fill="#161417" stroke="#3B353A" strokeWidth="1" />
      {/* Platinum lugs */}
      <polygon points="156,64 172,64 172,96 151,98" fill="url(#steel-grad)" />
      <polygon points="244,64 228,64 228,96 249,98" fill="url(#steel-grad)" />
      <polygon points="156,236 172,236 172,204 151,202" fill="url(#steel-grad)" />
      <polygon points="244,236 228,236 228,204 249,202" fill="url(#steel-grad)" />
      {/* Rectangular chronograph pushers & crown */}
      <rect x="262" y="102" width="14" height="10" rx="1.5" transform="rotate(-28 262 102)" fill="url(#steel-grad)" stroke="#485058" strokeWidth="0.8" />
      <rect x="267" y="189" width="14" height="10" rx="1.5" transform="rotate(28 267 189)" fill="url(#steel-grad)" stroke="#485058" strokeWidth="0.8" />
      <rect x="275" y="141" width="11" height="18" rx="2" fill="url(#steel-grad)" stroke="#485058" strokeWidth="0.8" />
      {/* 950 Platinum case */}
      <circle cx="200" cy="150" r="76" fill="url(#steel-grad)" stroke="#4E5863" strokeWidth="1.4" />
      <circle cx="200" cy="150" r="68" fill="url(#silver-dial)" stroke="#9DA4AB" strokeWidth="1" />
      {/* Pulsometer outer track */}
      <circle cx="200" cy="150" r="63" fill="none" stroke="#1E1E22" strokeWidth="0.8" />
      <circle cx="200" cy="150" r="56" fill="none" stroke="#1E1E22" strokeWidth="0.8" />
      {railTicks.map((i) => {
        const rad = ((i * 6 - 90) * Math.PI) / 180;
        const inner = i % 5 === 0 ? 51.5 : 53.5;
        return (
          <line
            key={i}
            x1={200 + Math.cos(rad) * inner}
            y1={150 + Math.sin(rad) * inner}
            x2={200 + Math.cos(rad) * 56}
            y2={150 + Math.sin(rad) * 56}
            stroke="#1E1E22"
            strokeWidth={i % 5 === 0 ? 1.1 : 0.45}
          />
        );
      })}
      {/* Arabic numerals */}
      {numerals.map((num, idx) => {
        if (!num) return null;
        const rad = ((idx * 30 - 90) * Math.PI) / 180;
        return (
          <text
            key={num}
            x={200 + Math.cos(rad) * 44}
            y={150 + Math.sin(rad) * 44 + 3.5}
            textAnchor="middle"
            fill="#1D1D20"
            fontSize="9.5"
            fontFamily="Outfit, sans-serif"
            fontWeight="600"
          >
            {num}
          </text>
        );
      })}
      {/* Twin recessed subdials (4 & 8 o'clock) */}
      <circle cx="171" cy="161" r="16.5" fill="#DFD9CC" stroke="#9B958B" strokeWidth="0.8" />
      <circle cx="229" cy="161" r="16.5" fill="#DFD9CC" stroke="#9B958B" strokeWidth="0.8" />
      <line x1="171" y1="161" x2="171" y2="148" stroke="#183D78" strokeWidth="1.2" />
      <line x1="229" y1="161" x2="236" y2="152" stroke="#183D78" strokeWidth="1.2" />
      <circle cx="171" cy="161" r="1.8" fill="#183D78" />
      <circle cx="229" cy="161" r="1.8" fill="#183D78" />
      <text x="200" y="126" textAnchor="middle" fill="#1C1C20" fontSize="6.4" fontFamily="Outfit, sans-serif" fontWeight="600" letterSpacing="1.2">
        1815
      </text>
      {/* Blued steel lancet hands + central sweep */}
      <line x1="200" y1="150" x2="175" y2="132" stroke="#163E7A" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="200" y1="150" x2="228" y2="127" stroke="#163E7A" strokeWidth="2.1" strokeLinecap="round" />
      <line x1="200" y1="165" x2="200" y2="95" stroke="#1E1E22" strokeWidth="0.8" />
      <circle cx="200" cy="150" r="2.8" fill="#163E7A" />
    </WatchBackdrop>
  );
}

function JourneBleuPlate({ alt }: { alt: string }) {
  const numerals = ['12', '1', '2', '3', '4', '5', '6', '', '', '9', '10', '11'];

  return (
    <WatchBackdrop title={alt} subtitle="Ref. CB-TA · Tantalum">
      {/* Midnight strap with ivory stitch */}
      <rect x="171" y="20" width="58" height="68" rx="4" fill="#1B283A" stroke="#364860" strokeWidth="1" />
      <rect x="171" y="212" width="58" height="68" rx="4" fill="#1B283A" stroke="#364860" strokeWidth="1" />
      {/* Sculpted tantalum lugs */}
      <rect x="160" y="64" width="11" height="28" rx="3" fill="url(#tantalum-grad)" />
      <rect x="229" y="64" width="11" height="28" rx="3" fill="url(#tantalum-grad)" />
      <rect x="160" y="208" width="11" height="28" rx="3" fill="url(#tantalum-grad)" />
      <rect x="229" y="208" width="11" height="28" rx="3" fill="url(#tantalum-grad)" />
      {/* Tantalum case */}
      <circle cx="200" cy="150" r="76" fill="url(#tantalum-grad)" stroke="#1B232E" strokeWidth="1.4" />
      <rect x="275" y="141" width="10" height="18" rx="2" fill="url(#tantalum-grad)" stroke="#1B232E" strokeWidth="0.9" />
      {/* Chrome-blue mirror lacquer dial */}
      <circle cx="200" cy="150" r="68" fill="url(#journe-blue)" stroke="#7094B8" strokeWidth="0.9" />
      {/* Subtle light reflection across blue lacquer */}
      <ellipse cx="182" cy="122" rx="42" ry="18" transform="rotate(-24 182 122)" fill="#7EB6F0" opacity="0.13" />
      <circle cx="200" cy="150" r="61" fill="none" stroke="#FAF3E8" strokeOpacity="0.4" strokeWidth="0.7" />
      {/* Ivory numerals */}
      {numerals.map((num, idx) => {
        if (!num) return null;
        const rad = ((idx * 30 - 90) * Math.PI) / 180;
        return (
          <text
            key={num}
            x={200 + Math.cos(rad) * 48}
            y={150 + Math.sin(rad) * 48 + 3.5}
            textAnchor="middle"
            fill="#FAF3E8"
            fontSize="10.5"
            fontFamily="Cormorant Garamond, serif"
            fontWeight="700"
          >
            {num}
          </text>
        );
      })}
      {/* Offset small seconds at 7:30 */}
      <circle cx="174" cy="172" r="15.5" fill="#0B335C" stroke="#FAF3E8" strokeOpacity="0.55" strokeWidth="0.8" />
      <line x1="174" y1="172" x2="181" y2="162" stroke="#FAF3E8" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="174" cy="172" r="1.8" fill="#FAF3E8" />
      {/* Signature F.P. Journe lettering */}
      <text x="200" y="124" textAnchor="middle" fill="#FAF3E8" fillOpacity="0.9" fontSize="5.8" fontFamily="Space Mono, monospace" letterSpacing="1.2">
        CHRONOMÈTRE BLEU
      </text>
      {/* Ivory teardrop hands */}
      <line x1="200" y1="150" x2="177" y2="132" stroke="#FAF3E8" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="200" y1="150" x2="229" y2="128" stroke="#FAF3E8" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="200" cy="150" r="3" fill="#FAF3E8" />
    </WatchBackdrop>
  );
}

function HeritageWorkbenchPlate({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 600 375" className="w-full h-full block" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
      <defs>
        <radialGradient id="bench-bg" cx="50%" cy="48%" r="70%">
          <stop offset="0%" stopColor="#351923" />
          <stop offset="65%" stopColor="#210F16" />
          <stop offset="100%" stopColor="#13080C" />
        </radialGradient>
      </defs>
      <rect width="600" height="375" fill="url(#bench-bg)" />
      {/* Drafting grid */}
      <g stroke="#E6C27A" strokeOpacity="0.08" strokeWidth="1">
        {Array.from({ length: 15 }, (_, i) => (
          <line key={`vg-${i}`} x1={i * 42} y1="0" x2={i * 42} y2="375" />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`hg-${i}`} x1="0" y1={i * 40} x2="600" y2={i * 40} />
        ))}
      </g>
      <rect x="22" y="22" width="556" height="331" fill="none" stroke="#E6C27A" strokeOpacity="0.28" strokeWidth="1" />
      {/* Large mainplate elevation drawing */}
      <circle cx="245" cy="188" r="112" fill="none" stroke="#E6C27A" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="245" cy="188" r="98" fill="none" stroke="#E6C27A" strokeOpacity="0.22" strokeDasharray="4 4" />
      <circle cx="245" cy="188" r="76" fill="none" stroke="#E6C27A" strokeOpacity="0.35" />
      {/* Balance wheel */}
      <circle cx="302" cy="144" r="34" fill="none" stroke="#E07A5F" strokeOpacity="0.8" strokeWidth="1.5" />
      <line x1="268" y1="144" x2="336" y2="144" stroke="#E07A5F" strokeOpacity="0.6" strokeWidth="1" />
      <line x1="302" y1="110" x2="302" y2="178" stroke="#E07A5F" strokeOpacity="0.6" strokeWidth="1" />
      <circle cx="302" cy="144" r="5" fill="#E07A5F" />
      {/* Gear train wheels */}
      <circle cx="195" cy="212" r="40" fill="none" stroke="#E6C27A" strokeOpacity="0.65" strokeWidth="1.2" />
      <circle cx="195" cy="212" r="8" fill="#E6C27A" fillOpacity="0.4" />
      <circle cx="248" cy="236" r="24" fill="none" stroke="#FAF3E8" strokeOpacity="0.45" strokeWidth="1.1" />
      <circle cx="248" cy="236" r="4.5" fill="#E07A5F" />
      {/* Crosshairs & dimension callouts */}
      <line x1="110" y1="188" x2="380" y2="188" stroke="#E6C27A" strokeOpacity="0.25" strokeDasharray="6 4" />
      <line x1="245" y1="54" x2="245" y2="322" stroke="#E6C27A" strokeOpacity="0.25" strokeDasharray="6 4" />
      {/* Right-hand legend panel */}
      <rect x="404" y="64" width="150" height="247" fill="#1A0B10" fillOpacity="0.72" stroke="#E6C27A" strokeOpacity="0.25" />
      <text x="420" y="92" fill="#E6C27A" fontSize="10" fontFamily="Space Mono, monospace" letterSpacing="1.6">
        ATELIER GENÈVE
      </text>
      <line x1="420" y1="104" x2="538" y2="104" stroke="#E6C27A" strokeOpacity="0.3" />
      <text x="420" y="132" fill="#FAF3E8" fontSize="17" fontFamily="Cormorant Garamond, serif" fontWeight="700">
        Caliber Elevation
      </text>
      <text x="420" y="156" fill="#D4B8BF" fontSize="9.5" fontFamily="Space Mono, monospace">
        46°12′N 06°08′E
      </text>
      <text x="420" y="186" fill="#D4B8BF" fontSize="8.5" fontFamily="Space Mono, monospace">
        Ø MAINPLATE · 30.0 MM
      </text>
      <text x="420" y="206" fill="#D4B8BF" fontSize="8.5" fontFamily="Space Mono, monospace">
        FREQ · 18,000 VPH
      </text>
      <text x="420" y="226" fill="#D4B8BF" fontSize="8.5" fontFamily="Space Mono, monospace">
        RESERVE · 48 HOURS
      </text>
      <text x="420" y="246" fill="#D4B8BF" fontSize="8.5" fontFamily="Space Mono, monospace">
        FINISH · ANGLAGE
      </text>
      <text x="420" y="286" fill="#E6C27A" fillOpacity="0.8" fontSize="9" fontFamily="Space Mono, monospace">
        ARCHIVE · EST. 1984
      </text>
    </svg>
  );
}

function HeritageLedgerPlate({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full block" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
      <rect width="400" height="300" fill="#1C0C12" />
      {/* Open burgundy folio */}
      <rect x="38" y="34" width="324" height="232" rx="6" fill="#3D1A25" stroke="#8A5666" strokeWidth="1.2" />
      <rect x="52" y="46" width="144" height="208" rx="2" fill="#F2E8D5" />
      <rect x="204" y="46" width="144" height="208" rx="2" fill="#EAE0CA" />
      <line x1="200" y1="34" x2="200" y2="266" stroke="#220E15" strokeWidth="3" />
      {/* Left page ruled ledger entries */}
      <text x="68" y="74" fill="#3A2218" fontSize="13" fontFamily="Cormorant Garamond, serif" fontWeight="700">
        Ledger IV · 1984
      </text>
      <line x1="68" y1="84" x2="180" y2="84" stroke="#8C6D46" strokeWidth="1" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <line x1="68" y1={104 + i * 18} x2="180" y2={104 + i * 18} stroke="#B8A98E" strokeWidth="0.7" />
          <rect x="68" y={97 + i * 18} width={i % 2 === 0 ? 52 : 68} height="3" fill="#5A4232" opacity="0.45" />
          <rect x="150" y={97 + i * 18} width="26" height="3" fill="#8C6D46" opacity="0.55" />
        </g>
      ))}
      {/* Right page movement sketch */}
      <circle cx="276" cy="134" r="46" fill="none" stroke="#3A2218" strokeWidth="1.2" />
      <circle cx="276" cy="134" r="32" fill="none" stroke="#8C6D46" strokeWidth="0.9" strokeDasharray="3 3" />
      <circle cx="276" cy="134" r="6" fill="#A64D3E" />
      <line x1="276" y1="88" x2="276" y2="180" stroke="#3A2218" strokeOpacity="0.3" strokeWidth="0.8" />
      <line x1="230" y1="134" x2="322" y2="134" stroke="#3A2218" strokeOpacity="0.3" strokeWidth="0.8" />
      <text x="276" y="210" textAnchor="middle" fill="#3A2218" fontSize="8" fontFamily="Space Mono, monospace" letterSpacing="1.2">
        RUE DU RHÔNE
      </text>
      <text x="276" y="226" textAnchor="middle" fill="#6D5840" fontSize="7.5" fontFamily="Space Mono, monospace">
        SERIAL INDEX · 001–480
      </text>
    </svg>
  );
}

function HeritageLoupePlate({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full block" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
      <defs>
        <radialGradient id="loupe-bg" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#3B1B26" />
          <stop offset="100%" stopColor="#14080C" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#loupe-bg)" />
      {/* Background gear train */}
      <circle cx="140" cy="160" r="64" fill="none" stroke="#E6C27A" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="8 6" />
      <circle cx="270" cy="145" r="52" fill="none" stroke="#E6C27A" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="6 5" />
      {/* Brass loupe outer bezel */}
      <circle cx="200" cy="146" r="82" fill="#1C0D12" stroke="#E6C27A" strokeWidth="7" />
      <circle cx="200" cy="146" r="71" fill="#2A131C" stroke="#8A5666" strokeWidth="1.2" />
      {/* Magnified escapement & ruby jewels */}
      <circle cx="200" cy="146" r="46" fill="none" stroke="#E6C27A" strokeWidth="1.6" />
      <circle cx="200" cy="146" r="32" fill="none" stroke="#E6C27A" strokeOpacity="0.5" strokeDasharray="3 4" />
      {Array.from({ length: 12 }, (_, i) => {
        const rad = (i * 30 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={200 + Math.cos(rad) * 46}
            y1={146 + Math.sin(rad) * 46}
            x2={200 + Math.cos(rad) * 56}
            y2={146 + Math.sin(rad) * 56}
            stroke="#E6C27A"
            strokeWidth="2.4"
          />
        );
      })}
      <circle cx="200" cy="146" r="9" fill="#E07A5F" stroke="#FAF3E8" strokeWidth="1" />
      <circle cx="176" cy="118" r="5" fill="#E07A5F" />
      <circle cx="228" cy="176" r="5" fill="#E07A5F" />
      <line x1="176" y1="118" x2="228" y2="176" stroke="#FAF3E8" strokeOpacity="0.4" strokeWidth="1" />
      <text x="200" y="264" textAnchor="middle" fill="#E6C27A" fillOpacity="0.72" fontSize="9" fontFamily="Space Mono, monospace" letterSpacing="1.6">
        10× CALIBER INSPECTION
      </text>
    </svg>
  );
}

function CuratorMedallion({
  initials,
  city,
  alt,
  accent,
}: {
  initials: string;
  city: string;
  alt: string;
  accent: string;
}) {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full block" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
      <defs>
        <radialGradient id={`curator-${initials}`} cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#3E1C28" />
          <stop offset="68%" stopColor="#210F16" />
          <stop offset="100%" stopColor="#13080C" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#curator-${initials})`} />
      {/* Concentric horological chapter ring */}
      <circle cx="150" cy="144" r="96" fill="none" stroke="#E6C27A" strokeOpacity="0.22" strokeWidth="1" />
      <circle cx="150" cy="144" r="82" fill="none" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="150" cy="144" r="72" fill="#1A0B10" stroke="#E6C27A" strokeOpacity="0.25" strokeWidth="1" />
      {Array.from({ length: 12 }, (_, i) => {
        const rad = (i * 30 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={150 + Math.cos(rad) * 84}
            y1={144 + Math.sin(rad) * 84}
            x2={150 + Math.cos(rad) * 93}
            y2={144 + Math.sin(rad) * 93}
            stroke="#E6C27A"
            strokeOpacity={i % 3 === 0 ? '0.65' : '0.28'}
            strokeWidth={i % 3 === 0 ? '1.8' : '1'}
          />
        );
      })}
      <text
        x="150"
        y="162"
        textAnchor="middle"
        fill="#FAF3E8"
        fontSize="58"
        fontFamily="Cormorant Garamond, serif"
        fontWeight="700"
        letterSpacing="3"
      >
        {initials}
      </text>
      <text
        x="150"
        y="270"
        textAnchor="middle"
        fill="#E6C27A"
        fillOpacity="0.7"
        fontSize="10"
        fontFamily="Space Mono, monospace"
        letterSpacing="2.4"
      >
        {city.toUpperCase()}
      </text>
    </svg>
  );
}

export function HorologicalPlate({ plateId, alt, className = '' }: HorologicalPlateProps) {
  let content: React.ReactNode;
  switch (plateId) {
    case 'ap-5402':
      content = <RoyalOakPlate alt={alt} />;
      break;
    case 'breguet-souscription':
      content = <BreguetSouscriptionPlate alt={alt} />;
      break;
    case 'lange-1815':
      content = <Lange1815Plate alt={alt} />;
      break;
    case 'journe-bleu':
      content = <JourneBleuPlate alt={alt} />;
      break;
    case 'heritage-workbench':
      content = <HeritageWorkbenchPlate alt={alt} />;
      break;
    case 'heritage-ledger':
      content = <HeritageLedgerPlate alt={alt} />;
      break;
    case 'heritage-loupe':
      content = <HeritageLoupePlate alt={alt} />;
      break;
    case 'curator-henri':
      content = <CuratorMedallion initials="HD" city="Geneva · 1984" alt={alt} accent="#E6C27A" />;
      break;
    case 'curator-clara':
      content = <CuratorMedallion initials="CV" city="Zurich" alt={alt} accent="#E07A5F" />;
      break;
    case 'curator-matteo':
      content = <CuratorMedallion initials="MB" city="Neuchâtel" alt={alt} accent="#95E1ED" />;
      break;
    default:
      content = <HeritageWorkbenchPlate alt={alt} />;
      break;
  }

  return <div className={`overflow-hidden ${className}`}>{content}</div>;
}
