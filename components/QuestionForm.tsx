'use client';

import { useState } from 'react';
import { site } from '@/lib/site';
import type { ExploreText } from '@/content/pages/explore';
import { Icon } from './Icon';

export function QuestionForm({ f }: { f: ExploreText['ask']['form'] }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return;
    setState('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Keşfet · Yeni soru — ${data.konu}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: data.eposta,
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
    <form className="form" onSubmit={onSubmit}>
      <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-row">
        <div className="field">
          <label htmlFor="q-ad">{f.name} *</label>
          <input id="q-ad" name="ad" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="q-eposta">{f.email} *</label>
          <input id="q-eposta" name="eposta" type="email" required autoComplete="email" dir="ltr" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="q-ulke">{f.country}</label>
          <input id="q-ulke" name="ulke" autoComplete="country-name" />
        </div>
        <div className="field">
          <label htmlFor="q-konu">{f.topic}</label>
          <select id="q-konu" name="konu" defaultValue={f.topics[0]}>
            {f.topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="q-soru">{f.question} *</label>
        <textarea id="q-soru" name="soru" required />
      </div>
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
