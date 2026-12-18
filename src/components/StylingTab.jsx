import { useState } from 'react';
import Field from './Field';
import { SECTIONS, PRESETS } from '../schema';

export default function StylingTab({ style, setStyle, setPage, tyEnabled, applyPreset }) {
  const [open, setOpen] = useState('appearance');
  const toggle = (s) => {
    const next = open === s.id ? null : s.id;
    setOpen(next);
    if (!next) return;
    if (s.ty) tyEnabled && setPage('thanks');
    else setPage((p) => (p === 'thanks' ? 0 : p));
  };
  return (
    <div>
      <div className="chips"><span>Quick themes</span>{Object.keys(PRESETS).map((n) => <button key={n} onClick={() => applyPreset(n)}>{n}</button>)}</div>
      {SECTIONS.map((s, i) => (
        <section className="card-s" key={s.id}>
          {(i === 0 || s.ty !== SECTIONS[i - 1].ty) && <h4 className="grp">{s.ty ? 'Thank you page styling' : 'Survey styling'}</h4>}
          <button className="acc-h" onClick={() => toggle(s)}><span>{s.title}</span><span>{open === s.id ? '−' : '+'}</span></button>
          {open === s.id && (
            <div className="grid">
              {s.fields.map((x) => (
                <Field key={x.key} label={x.label} type={x.type} opts={x.opts} value={style[s.id][x.key]} onChange={(v) => setStyle(s.id, x.key, v)} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
