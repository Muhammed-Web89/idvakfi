'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Sayfadaki tüm .reveal ve .stagger öğelerini görünür olduklarında canlandırır.
 * Layout içinde bir kez kullanılır; rota değişiminde yeniden tarar.
 */
export function RevealObserver({ path }: { path?: string }) {
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    const scan = () => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible), .stagger:not(.is-visible), .bars:not(.is-visible)'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    io?.disconnect();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => obs.observe(el));
    io = obs;
    };
    const raf = requestAnimationFrame(scan);
    const t = setTimeout(scan, 400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      io?.disconnect();
    };
  }, [path]);
  return null;
}

/** Üstte kaydırma ilerleme çubuğu */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        if (ref.current) ref.current.style.transform = `scaleX(${p})`;
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}

/** Görünür olunca 0'dan hedefe sayan sayaç */
export function Counter({ to, suffix = '', duration = 1800 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setVal(to);
      return;
    }
    let started = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref}>
      {val.toLocaleString('tr-TR')}
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

/** Panoya kopyala düğmesi */
export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn btn--gold"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text.replace(/\s/g, ''));
          setOk(true);
          setTimeout(() => setOk(false), 2200);
        } catch {
          /* yoksay */
        }
      }}
    >
      {ok ? done : label}
    </button>
  );
}
