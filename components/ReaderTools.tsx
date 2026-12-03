'use client';

import { useEffect, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import { Icon } from './Icon';

const SIZES = [0.94, 1.08, 1.22, 1.36];
const KEY = 'isdav-font';
const speechLang: Record<string, string> = { tr: 'tr-TR', en: 'en-GB', ar: 'ar-SA' };

/** Yazı boyutu, sesli dinleme ve paylaşım. `target` makale gövdesinin id'sidir. */
export function ReaderTools({ target, t, title }: { target: string; t: Dict; title: string }) {
  const [size, setSize] = useState(1);
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = Number(localStorage.getItem(KEY));
    if (saved >= 0 && saved < SIZES.length && localStorage.getItem(KEY) !== null) setSize(saved);
    if (!('speechSynthesis' in window)) return;
    const check = () => {
      const lang = speechLang[t.lang] ?? 'tr-TR';
      const voices = window.speechSynthesis.getVoices();
      setCanSpeak(voices.length === 0 || voices.some((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2))));
    };
    check();
    window.speechSynthesis.addEventListener?.('voiceschanged', check);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', check);
      window.speechSynthesis.cancel();
    };
  }, [t.lang]);

  useEffect(() => {
    const el = document.getElementById(target);
    if (el) el.style.setProperty('--prose-size', `${SIZES[size]}rem`);
  }, [size, target]);

  const change = (d: number) => {
    const n = Math.min(SIZES.length - 1, Math.max(0, size + d));
    setSize(n);
    localStorage.setItem(KEY, String(n));
  };

  const toggleSpeech = () => {
    const s = window.speechSynthesis;
    if (speaking) {
      s.cancel();
      setSpeaking(false);
      return;
    }
    const el = document.getElementById(target);
    if (!el) return;
    const lang = speechLang[t.lang] ?? 'tr-TR';
    // Uzun metinlerde tarayıcıların kesmemesi için paragraf paragraf okunur
    const parts = [title, ...Array.from(el.querySelectorAll('h2, h3, p, li, blockquote')).map((n) => n.textContent?.trim() ?? '')].filter(Boolean);
    const voice = s.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
    s.cancel();
    parts.forEach((txt, i) => {
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = lang;
      if (voice) u.voice = voice;
      u.rate = 0.98;
      if (i === parts.length - 1) u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      s.speak(u);
    });
    setSpeaking(true);
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* kullanıcı vazgeçti */
      }
      return;
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="reader-tools">
      <div className="reader-size" role="group" aria-label={t.common.fontSize}>
        <button type="button" onClick={() => change(-1)} disabled={size === 0} aria-label={`${t.common.fontSize} −`}>
          A<small>−</small>
        </button>
        <span aria-hidden="true">{t.common.fontSize}</span>
        <button type="button" onClick={() => change(1)} disabled={size === SIZES.length - 1} aria-label={`${t.common.fontSize} +`}>
          A<small>+</small>
        </button>
      </div>
      {canSpeak && (
        <button type="button" className={`reader-btn${speaking ? ' is-on' : ''}`} onClick={toggleSpeech} aria-pressed={speaking}>
          <Icon name={speaking ? 'stop' : 'headphones'} size={18} />
          {speaking ? t.common.stop : t.common.listen}
        </button>
      )}
      <button type="button" className="reader-btn" onClick={share}>
        <Icon name={copied ? 'check' : 'share'} size={18} />
        {copied ? t.common.copied : t.common.share}
      </button>
    </div>
  );
}

/** İçindekiler: okunan bölümü vurgular */
export function Toc({ items, label }: { items: { id: string; text: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-90px 0px -65% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-label={label}>
      <strong>{label}</strong>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}>
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
