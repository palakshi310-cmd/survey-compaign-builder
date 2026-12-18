import { useState, useEffect, useRef } from 'react';
import lottie from 'lottie-web';

const txt = (s) => ({
  color: s.color, fontFamily: s.font, fontSize: s.size, fontWeight: s.bold ? 700 : +s.weight,
  fontStyle: s.italic ? 'italic' : 'normal', textDecoration: s.underline ? 'underline' : 'none',
  textAlign: s.align, margin: `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px`,
});
const JUST = { left: 'flex-start', center: 'center', right: 'flex-end' };
const corners = (s) => `${s.rtl}px ${s.rtr}px ${s.rbr}px ${s.rbl}px`;
const margin = (s) => `${s.mt}px ${s.mr}px ${s.mb}px ${s.ml}px`;

function Lottie({ data, style }) {
  const ref = useRef();
  useEffect(() => {
    const a = lottie.loadAnimation({ container: ref.current, renderer: 'svg', loop: true, autoplay: true, animationData: JSON.parse(JSON.stringify(data)) });
    return () => a.destroy();
  }, [data]);
  return <div ref={ref} style={style} />;
}

function Btn({ s, children, onClick }) {
  return (
    <div style={{ display: 'flex', justifyContent: JUST[s.align], margin: margin(s) }}>
      <button onClick={onClick} style={{
        width: s.full ? '100%' : s.width, height: s.height, color: s.color, background: s.bg,
        border: `${s.borderWidth}px solid ${s.borderColor}`, borderRadius: corners(s), fontFamily: s.font,
        fontSize: s.size, fontWeight: s.bold ? 700 : 400, fontStyle: s.italic ? 'italic' : 'normal', cursor: 'pointer',
      }}>{children}</button>
    </div>
  );
}

function Cross({ s, onClick }) {
  if (!s.enabled) return null;
  const plain = s.style === 'plain';
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', margin: margin(s) }}>
      <button aria-label="Close" onClick={onClick} style={{
        width: s.size, height: s.size, padding: 0, cursor: 'pointer', display: 'grid', placeItems: 'center',
        borderRadius: { circle: '50%', thin: '50%', square: 6, plain: 0 }[s.style],
        background: plain ? 'transparent' : s.fill, border: plain ? 'none' : `${s.style === 'thin' ? 1 : 2}px solid ${s.stroke}`,
      }}>
        {s.icon ? <img src={s.icon} width={s.size * 0.6} height={s.size * 0.6} alt="" /> : (
          <svg width={s.size * 0.5} height={s.size * 0.5} viewBox="0 0 10 10" stroke={s.color} strokeWidth={s.style === 'thin' ? 1 : 1.8} strokeLinecap="round"><path d="M1 1l8 8M9 1L1 9" /></svg>
        )}
      </button>
    </div>
  );
}

export default function Preview({ config, page, setPage }) {
  const { content: c, style: s } = config;
  const [sel, setSel] = useState({});
  const [cm, setCm] = useState({});
  const [closed, setClosed] = useState(false);
  const a = s.appearance, o = s.option;
  const q = page === 'thanks' ? null : c.questions[page];
  const ty = c.thankYou;

  const done = () => (ty.enabled ? setPage('thanks') : setClosed(true));
  const submit = () => {
    const ch = sel[q.id] || [];
    const rule = q.logic.find((r) => ch.includes(r.optionId));
    const t = rule ? rule.goTo : 'next';
    if (t === 'thanks') return done();
    if (t === 'end') return setClosed(true);
    const n = /^\d+$/.test(t) && +t < c.numPages ? +t : page + 1;
    n >= c.numPages ? done() : setPage(n);
  };
  const pick = (id) => setSel((p) => {
    const cur = p[q.id] || [];
    if (o.layout === 'checkbox') return { ...p, [q.id]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    return { ...p, [q.id]: [id] };
  });
  const tyCta = () => {
    if (ty.redirect === 'url' && ty.redirectUrl) window.open(ty.redirectUrl, '_blank', 'noopener');
    else setClosed(true);
  };

  return (
    <div className="phone">
      <div className="screen">
        <div className="notch" /><div className="fakeapp"><b>Your app</b><i /><i /><i /></div>
        {closed ? (
          <div className="closed"><button className="btn" onClick={() => { setClosed(false); setPage(0); }}>↺ Reopen survey</button></div>
        ) : (
          <>
            <div className="backdrop" style={{ background: a.backdropColor, opacity: a.backdropOpacity }} />
            <div className="sheet">
              <div key={a.delay} className="sheetcard" style={{ background: a.bg, borderRadius: corners(a), animationDelay: `${a.delay}s` }}>
                <Cross s={s.cross} onClick={() => setClosed(true)} />
                {q ? (
                  <>
                    <h3 style={txt(s.title)}>{q.title}</h3>
                    <p style={txt(s.subtitle)}>{q.subtitle}</p>
                    {q.options.map((op) => {
                      const on = (sel[q.id] || []).includes(op.id);
                      const st = on ? s.selected : s.unselected;
                      return (
                        <div key={op.id} role={o.layout === 'checkbox' ? 'checkbox' : 'radio'} aria-checked={on} tabIndex={0}
                          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(op.id); } }}
                          onClick={() => pick(op.id)} style={{
                          display: 'flex', alignItems: 'center', cursor: 'pointer', height: o.height, marginBottom: o.optionSpacing,
                          gap: o.bulletSpacing, padding: '0 12px', boxSizing: 'border-box', borderRadius: o.radius,
                          flexDirection: o.layout === 'alternative' ? 'row-reverse' : 'row',
                          border: `${st.borderWidth}px solid ${st.borderColor}`, background: st.bg, color: st.color,
                          fontFamily: st.font, fontSize: st.size, fontWeight: +st.weight, fontStyle: st.italic ? 'italic' : 'normal',
                        }}>
                          {o.layout !== 'filled' && (
                            <span style={{
                              width: 16, height: 16, flex: 'none', boxSizing: 'border-box', border: `2px solid ${st.borderColor}`,
                              borderRadius: o.layout === 'checkbox' ? 4 : '50%', background: on ? st.borderColor : 'transparent',
                            }} />
                          )}
                          <span style={{ flex: 1, textAlign: st.align }}>{op.text}</span>
                        </div>
                      );
                    })}
                    {q.comments && (
                      <textarea rows={3} placeholder="Additional comments" value={cm[q.id] || ''} onChange={(e) => setCm({ ...cm, [q.id]: e.target.value })}
                        style={{
                          width: '100%', boxSizing: 'border-box', padding: 10, borderRadius: o.radius, resize: 'none',
                          border: `${s.comment.borderWidth}px solid ${s.comment.borderColor}`, background: s.comment.bg, color: s.comment.color,
                          fontFamily: s.comment.font, fontSize: s.comment.size, fontWeight: +s.comment.weight,
                          fontStyle: s.comment.italic ? 'italic' : 'normal', textAlign: s.comment.align,
                        }} />
                    )}
                    <Btn s={s.cta} onClick={submit}>{q.submitText}</Btn>
                  </>
                ) : (
                  <>
                    {ty.media && (
                      <div style={{ display: 'flex', justifyContent: 'center', margin: margin(s.tyImage) }}>
                        {ty.media.kind === 'lottie'
                          ? <Lottie data={ty.media.data} style={{ width: s.tyImage.width, height: s.tyImage.height }} />
                          : <img src={ty.media.src} alt="" style={{ width: s.tyImage.width, height: s.tyImage.height, objectFit: 'contain' }} />}
                      </div>
                    )}
                    <h3 style={txt(s.tyTitle)}>{ty.title}</h3>
                    <p style={txt(s.tySubtitle)}>{ty.subtitle}</p>
                    <Btn s={s.tyButton} onClick={tyCta}>{ty.ctaText}</Btn>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
