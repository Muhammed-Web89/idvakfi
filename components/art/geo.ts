// Geometrik yardımcılar — deterministik (SSR ile istemci aynı çıktıyı üretir)

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** {n/k} yıldız çokgeni (ör. 8/3 → klasik sekiz köşeli İslami yıldız) */
export function starPolygon(cx: number, cy: number, r: number, n = 8, k = 3, rot = -90) {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = ((rot + (i * k * 360) / n) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
}

/** İç içe iki kareden oluşan sekiz köşeli yıldız (Rub el Hizb biçimi) */
export function octagram(cx: number, cy: number, r: number) {
  const sq = (rot: number) => {
    const p: string[] = [];
    for (let i = 0; i < 4; i++) {
      const a = ((rot + i * 90) * Math.PI) / 180;
      p.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return `M${p.join('L')}Z`;
  };
  return sq(0) + sq(45);
}

/** Çok katmanlı rozet (girih) çizgileri */
export function rosette(cx: number, cy: number, r: number, n = 16) {
  let d = '';
  for (let i = 0; i < 4; i++) d += starPolygon(cx, cy, r * (1 - i * 0.2), n, Math.floor(n / 2) - 1 - i, -90 + i * (180 / n));
  return d;
}

export function polar(cx: number, cy: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
}

/**
 * Hilal (yeni ay) yolu: (cx,cy) merkezli R yarıçaplı daireden,
 * `ang` yönünde `d` kadar kaydırılmış r yarıçaplı daire çıkarılır.
 */
export function crescent(cx: number, cy: number, R: number, r: number, d: number, ang = -40) {
  const a = (ang * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const x = (d * d - r * r + R * R) / (2 * d);
  const h = Math.sqrt(Math.max(0, R * R - x * x));
  const p1 = [cx + x * ux - h * uy, cy + x * uy + h * ux];
  const p2 = [cx + x * ux + h * uy, cy + x * uy - h * ux];
  const f = (p: number[]) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
  return `M${f(p1)} A${R} ${R} 0 1 1 ${f(p2)} A${r} ${r} 0 1 0 ${f(p1)}Z`;
}
