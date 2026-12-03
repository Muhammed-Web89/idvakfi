'use client';

import { useState } from 'react';
import { site } from '@/lib/site';
import type { Dict } from '@/lib/i18n';
import { Icon } from './Icon';

type F = Dict['membership']['form'];

export function MembershipForm({ f }: { f: F }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return; // bot
    setState('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Yeni üyelik başvurusu — ${data.adSoyad}`,
          _template: 'table',
          _captcha: 'false',
          ...data,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('ok');
      form.reset();
    } catch {
      setState('err');
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-row">
        <div className="field">
          <label htmlFor="adSoyad">{f.name} *</label>
          <input id="adSoyad" name="adSoyad" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="telefon">{f.phone} *</label>
          <input id="telefon" name="telefon" type="tel" required autoComplete="tel" dir="ltr" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="eposta">{f.email} *</label>
          <input id="eposta" name="eposta" type="email" required autoComplete="email" dir="ltr" />
        </div>
        <div className="field">
          <label htmlFor="sehir">{f.city} *</label>
          <input id="sehir" name="sehir" required autoComplete="address-level2" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="meslek">{f.job}</label>
          <input id="meslek" name="meslek" autoComplete="organization-title" />
        </div>
        <div className="field">
          <label htmlFor="uyelikTuru">{f.type}</label>
          <select id="uyelikTuru" name="uyelikTuru" defaultValue={f.types[0]}>
            {f.types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="referans1">{f.ref1} *</label>
          <input id="referans1" name="referans1" required />
        </div>
        <div className="field">
          <label htmlFor="referans2">{f.ref2} *</label>
          <input id="referans2" name="referans2" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="mesaj">{f.message}</label>
        <textarea id="mesaj" name="mesaj" />
      </div>
      <label className="checkbox">
        <input type="checkbox" name="taahhut" value="Kabul ediyorum" required />
        <span>{f.pledge}</span>
      </label>
      <label className="checkbox">
        <input type="checkbox" name="kvkk" value="Onaylandı" required />
        <span>{f.kvkk}</span>
      </label>
      <div>
        <button className="btn btn--navy" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? f.sending : f.submit}
          <Icon name="arrow" />
        </button>
      </div>
      {state === 'ok' && <div className="form-status form-status--ok" role="status">{f.ok}</div>}
      {state === 'err' && (
        <div className="form-status form-status--err" role="alert">
          {f.err} <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      )}
    </form>
  );
}
