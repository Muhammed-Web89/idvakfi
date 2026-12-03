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
