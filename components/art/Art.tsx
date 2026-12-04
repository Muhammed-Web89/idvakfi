import { crescent, octagram, polar, rng, rosette, starPolygon } from './geo';

const GOLD = '#d9b965';
const GOLD_SOFT = '#efe0b6';

/* ------------------------------------------------------------------
   Ana sayfa kahraman sahnesi: gece seması, hilal, rozet, cami silueti
   ------------------------------------------------------------------ */
export function HeroScene({ rtl = false }: { rtl?: boolean }) {
  const rand = rng(7);
  const stars = Array.from({ length: 90 }, () => ({
    x: rand() * 1440,
    y: rand() * 560,
    r: rand() * 1.4 + 0.3,
    t: 2 + rand() * 4,
    d: rand() * 4,
  }));

  return (
    <svg className="hero-scene" viewBox="0 0 1440 900" preserveAspectRatio={rtl ? 'xMinYMid slice' : 'xMaxYMid slice'} aria-hidden="true">
      <defs>
        <radialGradient id="hs-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD_SOFT} stopOpacity="0.45" />
          <stop offset="100%" stopColor={GOLD_SOFT} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1f38" stopOpacity="0" />
          <stop offset="100%" stopColor="#071526" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="hs-city" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#163a66" />
          <stop offset="100%" stopColor="#081a30" />
        </linearGradient>
        <mask id="hs-crescent">
          <rect width="1440" height="900" fill="#000" />
          <circle cx="1090" cy="250" r="96" fill="#fff" />
          <circle cx="1128" cy="226" r="84" fill="#000" />
        </mask>
      </defs>
      <g transform={rtl ? 'matrix(-1 0 0 1 1440 0)' : undefined}>

      {/* yıldızlar */}
      {stars.map((s, i) => (
        <circle
          key={i}
          className="twinkle"
          cx={s.x.toFixed(1)}
          cy={s.y.toFixed(1)}
          r={s.r.toFixed(2)}
          fill="#fff"
          style={{ ['--t' as string]: `${s.t.toFixed(1)}s`, ['--d' as string]: `${s.d.toFixed(1)}s` }}
        />
      ))}

      {/* büyük rozet */}
      <g opacity="0.16">
        <path className="spin-slow" d={rosette(1090, 330, 330, 16)} fill="none" stroke={GOLD} strokeWidth="1" />
      </g>
      <g opacity="0.12">
        <path className="spin-rev" d={octagram(1090, 330, 210)} fill="none" stroke={GOLD} strokeWidth="1" />
      </g>

      {/* hilal ve parıltı */}
      <circle className="glow" cx="1090" cy="250" r="220" fill="url(#hs-moon)" />
      <rect className="fade-in" width="1440" height="900" fill={GOLD_SOFT} mask="url(#hs-crescent)" style={{ ['--d' as string]: '0.3s' }} />
      <g className="twinkle" style={{ ['--t' as string]: '4s' }}>
        <path d={starPolygon(1225, 170, 24, 16, 7)} fill="#fff" />
      </g>

      {/* fenerler */}
      {[
        { x: 1330, len: 330, d: 0 },
        { x: 1398, len: 250, d: 1.2 },
      ].map((l, i) => (
        <g key={i} className="sway" style={{ ['--d' as string]: `${l.d}s`, ['--t' as string]: `${5 + i}s` }}>
          <line x1={l.x} y1="0" x2={l.x} y2={l.len} stroke={GOLD} strokeOpacity="0.45" />
          <g transform={`translate(${l.x} ${l.len})`}>
            <circle r="30" fill={GOLD} opacity="0.12" className="glow" />
            <path d="M-9 4 L-12 26 L12 26 L9 4 Z" fill="#0b1f38" stroke={GOLD} strokeWidth="1.2" />
            <path d="M-12 4 Q0 -12 12 4 Z" fill={GOLD} opacity="0.9" />
            <rect x="-5" y="9" width="10" height="13" rx="2" fill={GOLD_SOFT} opacity="0.85" className="glow" />
            <path d="M-6 26 L0 36 L6 26 Z" fill={GOLD} opacity="0.9" />
          </g>
        </g>
      ))}

      <rect width="1440" height="900" fill="url(#hs-sky)" />

      {/* cami silueti — önce çizilir, sonra dolar */}
      <rect y="860" width="1440" height="40" fill="#081a30" />
      <g transform="translate(380 0)">
        <path className="fade-in" style={{ ['--d' as string]: '1.6s' }} d={mosquePath()} fill="url(#hs-city)" />
        <path
          className="draw"
          style={{ ['--len' as string]: '5200', ['--d' as string]: '0.2s' }}
          d={mosquePath()}
          fill="none"
          stroke={GOLD}
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        {/* pencerelerde ışık */}
        {[600, 660, 720, 780, 840].map((x, i) => (
          <rect key={x} className="twinkle" x={x - 7} y="790" width="14" height="26" rx="7" fill={GOLD_SOFT} opacity="0.7" style={{ ['--t' as string]: `${3 + i * 0.5}s`, ['--d' as string]: `${i * 0.4}s` }} />
        ))}
      </g>
      <rect y="880" width="1440" height="20" fill="#071526" />
      </g>
    </svg>
  );
}

function mosquePath() {
  // Simetrik cami: merkez kubbe, yarım kubbeler, dört minare
  return [
    'M-500 900 L-500 860 L380 860 L380 840',
    // sol dış minare
    'L392 840 L392 560 L386 560 L386 548 L392 548 L398 470 L404 548 L410 548 L410 560 L404 560 L404 840',
    'L470 840 L470 800 Q520 740 570 800',
    // sol iç minare
    'L570 840 L540 840 L540 520 L533 520 L533 506 L540 506 L547 410 L554 506 L561 506 L561 520 L554 520 L554 840 L580 840',
    // ana gövde ve kubbe
    'L580 760 Q620 700 660 730 Q720 560 780 730 Q820 700 860 760 L860 840',
    // sağ iç minare
    'L886 840 L886 520 L879 520 L879 506 L886 506 L893 410 L900 506 L907 506 L907 520 L900 520 L900 840',
    'L870 840 L870 800 Q920 740 970 800 L970 840',
    // sağ dış minare
    'L1036 840 L1036 560 L1030 560 L1030 548 L1036 548 L1042 470 L1048 548 L1054 548 L1054 560 L1048 560 L1048 840',
    'L1060 840 L1060 860 L1440 860 L1440 900 Z',
  ].join(' ');
}

/* ------------------------------------------------------------------
   Kayan geometrik desen (sayfa başlıkları ve alt bilgi için)
   ------------------------------------------------------------------ */
export function PatternBg({ className = 'page-hero-pattern', opacity = 0.09, id = 'pt' }: { className?: string; opacity?: number; id?: string }) {
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id={id} width="80" height="80" patternUnits="userSpaceOnUse">
          <path d={octagram(40, 40, 22)} fill="none" stroke={GOLD} strokeWidth="0.8" />
          <circle cx="40" cy="40" r="6" fill="none" stroke={GOLD} strokeWidth="0.8" />
          {/* Karo köşelerinde (eskiden X olan yerde) hilal; dört köşe komşu karolarla birleşir */}
          {[[0, 0], [80, 0], [0, 80], [80, 80]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={crescent(x, y, 12, 9.8, 5.5)} fill="none" stroke={GOLD} strokeWidth="0.8" />
          ))}
        </pattern>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`} opacity={opacity * 10}>
        <g className="drift">
          <rect x="0" y="0" width="200%" height="100%" fill={`url(#${id})`} />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------
   Dönen rozet — süs öğesi
   ------------------------------------------------------------------ */
export function RosetteArt({ size = 320 }: { size?: number }) {
  return (
    <svg viewBox="0 0 320 320" width={size} height={size} aria-hidden="true">
      <circle cx="160" cy="160" r="150" fill="none" stroke={GOLD} strokeOpacity="0.25" />
      <path className="spin-slow" d={rosette(160, 160, 145, 16)} fill="none" stroke={GOLD} strokeOpacity="0.55" />
      <path className="spin-rev" d={octagram(160, 160, 80)} fill="none" stroke={GOLD_SOFT} strokeWidth="1.4" />
      <path className="spin-mid" d={starPolygon(160, 160, 40, 8, 3)} fill={GOLD} fillOpacity="0.2" stroke={GOLD} />
      <circle cx="160" cy="160" r="8" fill={GOLD} />
    </svg>
  );
}

/* ------------------------------------------------------------------
   Dünya küresi ve bağlantı yayları — "Uluslararası davet"
   ------------------------------------------------------------------ */
export function GlobeArt() {
  const cities = [
    [110, 150], [205, 120], [250, 190], [150, 230], [190, 165], [95, 205],
  ];
  return (
    <svg viewBox="0 0 360 360" aria-hidden="true">
      <defs>
        <radialGradient id="gl-body" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#2a5a92" />
          <stop offset="1" stopColor="#0b1f38" />
        </radialGradient>
        <clipPath id="gl-clip">
          <circle cx="180" cy="180" r="130" />
        </clipPath>
      </defs>
      <circle cx="180" cy="180" r="168" fill="none" stroke={GOLD} strokeOpacity="0.25" strokeDasharray="2 8" className="spin-slow" />
      <circle cx="180" cy="180" r="130" fill="url(#gl-body)" />
      <g clipPath="url(#gl-clip)" fill="none" stroke={GOLD_SOFT} strokeOpacity="0.35" strokeWidth="1">
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx="180" cy="180" rx="130" ry="130">
            <animate attributeName="rx" values="130;0;130" dur="12s" begin={`${-i * 3}s`} repeatCount="indefinite" />
          </ellipse>
        ))}
        {[-80, -40, 0, 40, 80].map((y) => (
          <ellipse key={y} cx="180" cy={180 + y} rx={Math.sqrt(130 * 130 - y * y)} ry="10" />
        ))}
      </g>
      <g transform="translate(-20 -10)">
        {cities.slice(1).map(([x, y], i) => {
          const [x0, y0] = cities[0];
          const mx = (x0 + x) / 2;
          const my = Math.min(y0, y) - 50;
          return <path key={i} className="flow" d={`M${x0 + 20} ${y0 + 10} Q${mx + 20} ${my + 10} ${x + 20} ${y + 10}`} fill="none" stroke={GOLD} strokeWidth="1.5" />;
        })}
        {cities.map(([x, y], i) => (
          <g key={i} transform={`translate(${x + 20} ${y + 10})`}>
            <circle r="5" fill={GOLD} className="pulse-ring" style={{ ['--d' as string]: `${i * 0.5}s` }} opacity="0.6" />
            <circle r="3.5" fill={GOLD_SOFT} />
          </g>
        ))}
      </g>
      {/* yörüngedeki hilal */}
      <g className="spin-mid" style={{ transformOrigin: '180px 180px', transformBox: 'view-box' }}>
        <g transform="translate(180 12)">
          <path d="M8 -12 A13 13 0 1 0 8 12 A10 10 0 1 1 8 -12 Z" fill={GOLD} />
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------
   Açık kitap — Eğitim / Akademi
   ------------------------------------------------------------------ */
export function BookArt() {
  return (
    <svg viewBox="0 0 360 300" aria-hidden="true">
      <g opacity="0.5">
        {Array.from({ length: 12 }, (_, i) => {
          const [x, y] = polar(180, 150, 150, -180 + i * 15 + 7.5);
          return <line key={i} className="glow" x1="180" y1="150" x2={x} y2={y} stroke={GOLD} strokeOpacity="0.4" style={{ animationDelay: `${i * 0.2}s` }} />;
        })}
      </g>
      <circle cx="180" cy="140" r="46" fill={GOLD} opacity="0.12" className="glow" />
      <path className="spin-slow" d={octagram(180, 110, 26)} fill="none" stroke={GOLD_SOFT} />
      {/* kitap */}
      <path d="M40 180 Q110 160 180 190 Q250 160 320 180 L320 270 Q250 250 180 280 Q110 250 40 270 Z" fill="#0b1f38" stroke={GOLD} strokeWidth="1.5" />
      <path d="M52 176 Q115 158 180 186 L180 268 Q115 244 52 260 Z" fill="#14365f" />
      <path d="M308 176 Q245 158 180 186 L180 268 Q245 244 308 260 Z" fill="#17406f" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path className="draw" style={{ ['--len' as string]: '120', ['--d' as string]: `${0.4 + i * 0.25}s` }} d={`M70 ${194 + i * 13} Q118 ${182 + i * 13} 165 ${200 + i * 13}`} fill="none" stroke={GOLD_SOFT} strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <path className="draw" style={{ ['--len' as string]: '120', ['--d' as string]: `${0.5 + i * 0.25}s` }} d={`M195 ${200 + i * 13} Q242 ${182 + i * 13} 290 ${194 + i * 13}`} fill="none" stroke={GOLD_SOFT} strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* çevrilen sayfa */}
      <g style={{ transformOrigin: '180px 230px' }}>
        <path className="page-flip" d="M180 188 Q245 162 300 178 L300 258 Q245 246 180 270 Z" fill="#1d4a7f" fillOpacity="0.7" stroke={GOLD} strokeOpacity="0.5" />
      </g>
      <line x1="180" y1="186" x2="180" y2="280" stroke={GOLD} strokeWidth="1.5" />
      {[[90, 120], [270, 110], [310, 140], [60, 140]].map(([x, y], i) => (
        <circle key={i} className="twinkle float" cx={x} cy={y} r="2.5" fill={GOLD_SOFT} style={{ ['--d' as string]: `${i * 0.7}s` }} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------
   Kardeşlik halkası — Ümmetin birliği
   ------------------------------------------------------------------ */
export function UnityArt() {
  const ring = (r: number, n: number, off = 0) =>
    Array.from({ length: n }, (_, i) => polar(180, 180, r, off + (i * 360) / n));
  const inner = ring(70, 8, -90);
  const outer = ring(135, 16, -90);
  return (
    <svg viewBox="0 0 360 360" aria-hidden="true">
      <circle cx="180" cy="180" r="160" fill="none" stroke={GOLD} strokeOpacity="0.18" />
      <g className="spin-rev" style={{ transformOrigin: '180px 180px', transformBox: 'view-box' }}>
        <circle cx="180" cy="180" r="135" fill="none" stroke={GOLD} strokeOpacity="0.25" strokeDasharray="3 7" />
        {outer.map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2={inner[Math.floor(i / 2)][0]} y2={inner[Math.floor(i / 2)][1]} stroke={GOLD} strokeOpacity="0.25" />
            <circle cx={x} cy={y} r="6" fill="#17406f" stroke={GOLD_SOFT} strokeOpacity="0.7" />
          </g>
        ))}
      </g>
      <g className="spin-mid" style={{ transformOrigin: '180px 180px', transformBox: 'view-box' }}>
        <path d={starPolygon(180, 180, 70, 8, 3)} fill="none" stroke={GOLD} strokeOpacity="0.7" />
        {inner.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="9" fill={GOLD} fillOpacity="0.9" />
        ))}
      </g>
      <circle cx="180" cy="180" r="30" fill={GOLD} opacity="0.15" className="pulse-ring" />
      <circle cx="180" cy="180" r="26" fill="#0b1f38" stroke={GOLD} strokeWidth="1.5" />
      <path d="M186 168 A13 13 0 1 0 186 192 A10 10 0 1 1 186 168 Z" fill={GOLD} />
    </svg>
  );
}

/* ------------------------------------------------------------------
   İstişare masası — sekiz koltuk, ortak akıl
   ------------------------------------------------------------------ */
export function MeetingArt() {
  const seats = Array.from({ length: 8 }, (_, i) => polar(180, 180, 118, -90 + i * 45));
  return (
    <svg viewBox="0 0 360 360" aria-hidden="true">
      <circle cx="180" cy="180" r="160" fill="none" stroke={GOLD} strokeOpacity="0.15" />
      <circle cx="180" cy="180" r="84" fill="#102a4b" stroke={GOLD} strokeOpacity="0.6" strokeWidth="1.5" />
      <path className="draw" style={{ ['--len' as string]: '1400' }} d={starPolygon(180, 180, 118, 8, 3)} fill="none" stroke={GOLD} strokeOpacity="0.45" />
      <path className="spin-slow" d={rosette(180, 180, 62, 16)} fill="none" stroke={GOLD_SOFT} strokeOpacity="0.35" />
      {seats.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="16" fill={GOLD} className="pulse-ring" opacity="0.25" style={{ ['--d' as string]: `${i * 0.375}s` }} />
          <circle cx={x} cy={y} r="13" fill="#17406f" stroke={GOLD_SOFT} strokeWidth="1.4" />
          <circle cx={x} cy={y - 3} r="4" fill={GOLD_SOFT} />
          <path d={`M${x - 7} ${y + 8} Q${x} ${y} ${x + 7} ${y + 8}`} fill={GOLD_SOFT} />
        </g>
      ))}
      <circle cx="180" cy="180" r="10" fill={GOLD} className="glow" />
    </svg>
  );
}

/* ------------------------------------------------------------------
   Mihrap kemeri ve kandil — Hakkımızda / İlkeler
   ------------------------------------------------------------------ */
export function MihrabArt() {
  return (
    <svg viewBox="0 0 320 380" aria-hidden="true">
      {[0, 1, 2].map((i) => {
        const w = 130 - i * 28;
        const top = 40 + i * 30;
        return (
          <path
            key={i}
            className="draw"
            style={{ ['--len' as string]: '1100', ['--d' as string]: `${i * 0.35}s` }}
            d={`M${160 - w} 360 L${160 - w} ${top + 140} Q${160 - w} ${top + 40} 160 ${top} Q${160 + w} ${top + 40} ${160 + w} ${top + 140} L${160 + w} 360`}
            fill="none"
            stroke={i === 0 ? GOLD : GOLD_SOFT}
            strokeOpacity={0.8 - i * 0.2}
            strokeWidth={i === 0 ? 2 : 1.2}
          />
        );
      })}
      <path d="M74 360 L74 240 Q74 160 160 130 Q246 160 246 240 L246 360 Z" fill="#102a4b" />
      <path className="spin-slow" d={octagram(160, 205, 34)} fill="none" stroke={GOLD} strokeOpacity="0.5" />
      <g className="sway" style={{ ['--t' as string]: '6s' }}>
        <line x1="160" y1="100" x2="160" y2="190" stroke={GOLD} strokeOpacity="0.7" />
        <g transform="translate(160 214)">
          <circle r="44" fill={GOLD} opacity="0.12" className="glow" />
          <path d="M-18 -18 L18 -18 L24 6 L0 30 L-24 6 Z" fill="#0b1f38" stroke={GOLD} strokeWidth="1.5" />
          <path d="M-12 -12 L12 -12 L16 4 L0 20 L-16 4 Z" fill={GOLD_SOFT} opacity="0.85" className="glow" />
          <path d="M-18 -18 Q0 -34 18 -18" fill={GOLD} />
        </g>
      </g>
      <line x1="20" y1="360" x2="300" y2="360" stroke={GOLD} strokeOpacity="0.6" />
    </svg>
  );
}

/* ------------------------------------------------------------------
   Açılan kapı — Üyelik
   ------------------------------------------------------------------ */
export function GateArt() {
  return (
    <svg viewBox="0 0 320 380" aria-hidden="true">
      <circle cx="160" cy="200" r="120" fill={GOLD} opacity="0.12" className="glow" />
      <path d="M60 360 L60 170 Q60 70 160 40 Q260 70 260 170 L260 360 Z" fill={GOLD_SOFT} opacity="0.92" />
      <path className="spin-slow" d={rosette(160, 160, 60, 16)} fill="none" stroke="#c8a24c" strokeOpacity="0.7" />
      {/* kanatlar */}
      <path className="door door--l" d="M60 360 L60 170 Q60 80 160 48 L160 360 Z" fill="#102a4b" stroke={GOLD} strokeWidth="1.5" />
      <path className="door door--r" d="M260 360 L260 170 Q260 80 160 48 L160 360 Z" fill="#17375f" stroke={GOLD} strokeWidth="1.5" />
      <path d="M40 360 L40 165 Q40 52 160 18 Q280 52 280 165 L280 360" fill="none" stroke={GOLD} strokeWidth="2" className="draw" style={{ ['--len' as string]: '900' }} />
      <line x1="20" y1="360" x2="300" y2="360" stroke={GOLD} strokeOpacity="0.6" />
    </svg>
  );
}

/* ------------------------------------------------------------------
   Kandil — bağış / çağrı bantları
   ------------------------------------------------------------------ */
export function LanternArt() {
  return (
    <svg viewBox="0 0 220 320" aria-hidden="true">
      <g className="sway" style={{ ['--t' as string]: '5s' }}>
        <line x1="110" y1="0" x2="110" y2="70" stroke={GOLD} />
        <circle cx="110" cy="180" r="100" fill={GOLD} opacity="0.12" className="glow" />
        <path d="M80 70 L140 70 L150 92 L70 92 Z" fill={GOLD} />
        <path d="M70 92 L150 92 L160 230 L60 230 Z" fill="#0b1f38" stroke={GOLD} strokeWidth="2" />
        <path d="M84 104 L136 104 L143 218 L77 218 Z" fill={GOLD_SOFT} opacity="0.85" className="glow" />
        <path d="M110 104 L110 218 M84 160 L140 160" stroke="#c8a24c" strokeWidth="1.5" />
        <path className="spin-mid" d={octagram(110, 160, 18)} fill="none" stroke="#0b1f38" strokeWidth="1.4" />
        <path d="M60 230 L160 230 L140 258 L80 258 Z" fill={GOLD} />
        <path d="M100 258 L110 290 L120 258 Z" fill={GOLD} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------
   Kore / Doğu Asya — istişare kapakları için gece sahnesi
   ------------------------------------------------------------------ */
export function SkyArt({ variant = 0 }: { variant?: number }) {
  const rand = rng(11 + variant);
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`sk-bg-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#17406f" />
          <stop offset="1" stopColor="#071526" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#sk-bg-${variant})`} />
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} className="twinkle" cx={rand() * 640} cy={rand() * 220} r={rand() * 1.3 + 0.4} fill="#fff" style={{ ['--d' as string]: `${(rand() * 3).toFixed(1)}s` }} />
      ))}
      <path className="spin-slow" d={rosette(500, 110, 120, 16)} fill="none" stroke={GOLD} strokeOpacity="0.2" />
      <path d="M520 70 A42 42 0 1 0 520 150 A34 34 0 1 1 520 70 Z" fill={GOLD_SOFT} transform="translate(-20 0)" />
      {variant === 1 ? (
        <path d="M0 360 L0 300 L60 300 Q90 250 120 300 L150 300 L150 230 L156 200 L162 230 L162 300 L220 300 Q280 210 340 300 L400 300 L400 230 L406 200 L412 230 L412 300 L470 300 Q500 250 530 300 L640 300 L640 360 Z" fill="#081a30" stroke={GOLD} strokeOpacity="0.4" />
      ) : (
        <path d="M0 360 L0 290 L80 290 L80 262 L60 262 L110 236 L160 262 L140 262 L140 290 L230 290 L230 250 L270 220 L310 250 L310 290 L380 290 L380 240 L386 205 L392 240 L392 290 L640 290 L640 360 Z" fill="#081a30" stroke={GOLD} strokeOpacity="0.4" />
      )}
    </svg>
  );
}

/** Makale kartları ve kapaklar için isimle seçim */
export function ArtByName({ name }: { name?: string }) {
  switch (name) {
    case 'globe':
      return <Framed><GlobeArt /></Framed>;
    case 'book':
      return <Framed><BookArt /></Framed>;
    case 'unity':
      return <Framed><UnityArt /></Framed>;
    case 'meeting':
      return <Framed><MeetingArt /></Framed>;
    case 'sky-1':
      return <SkyArt variant={1} />;
    default:
      return <SkyArt variant={0} />;
  }
}

function Framed({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="fr-bg" cx="50%" cy="40%" r="80%">
          <stop offset="0" stopColor="#1a4170" />
          <stop offset="1" stopColor="#071526" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="url(#fr-bg)" />
      <svg x="200" y="20" width="240" height="320" viewBox="0 0 360 360">
        {children}
      </svg>
    </svg>
  );
}
