import { useState } from 'react';
import Field from './Field';
import { newOpt, uid, resize } from '../defaults';

export default function ContentTab({ content: c, setContent, page, setPage }) {
  const [open, setOpen] = useState(0);
  const upQ = (i, fn) => setContent((c) => ({ ...c, questions: c.questions.map((q, j) => (j === i ? { ...q, ...fn(q) } : q)) }));
  const setTY = (p) => setContent((c) => ({ ...c, thankYou: { ...c.thankYou, ...p } }));
  const setNum = (v) => {
    const n = Math.max(1, Math.min(20, Math.round(+v) || 1));
    setContent((c) => ({ ...c, numPages: n, questions: resize(c.questions, n) }));
  };
  const uploadMedia = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['png', 'jpg', 'jpeg', 'gif', 'json'].includes(ext)) return alert('Supported: PNG, JPG, JPEG, GIF, Lottie (.json)');
    const r = new FileReader();
    if (ext === 'json') {
      r.onload = () => { try { setTY({ media: { kind: 'lottie', data: JSON.parse(r.result), name: file.name } }); } catch { alert('Invalid Lottie JSON'); } };
      r.readAsText(file);
    } else {
      r.onload = () => setTY({ media: { kind: 'image', src: r.result, name: file.name } });
      r.readAsDataURL(file);
    }
  };
  const ty = c.thankYou;

  return (
    <div>
      <section className="card-s">
        <h3>Introduction</h3>
        <Field label="Number of survey pages (1-20)" type="num" value={c.numPages} opts={{ min: 1, max: 20 }} onChange={setNum} />
        <p className="hint">Each page is one question. Changing this adds or removes question sections.</p>
      </section>

      {c.questions.map((q, i) => {
        const isOpen = open === i;
        return (
          <section className="card-s" key={q.id}>
            <button className="acc-h" onClick={() => { setOpen(isOpen ? null : i); setPage(i); }}>
              <span>Question {i + 1}{page === i ? ' (previewing)' : ''}</span><span>{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="stack">
                <Field label="Title" type="text" value={q.title} onChange={(v) => upQ(i, () => ({ title: v }))} />
                <Field label="Subtitle" type="area" value={q.subtitle} onChange={(v) => upQ(i, () => ({ subtitle: v }))} />
                <label className="lbl">Options (min 2)</label>
                {q.options.map((o, k) => (
                  <div className="optrow" key={o.id}>
                    <input className={o.text.trim() ? '' : 'bad'} aria-label={`Option ${k + 1}`} value={o.text} placeholder={`Option ${k + 1}`}
                      onChange={(e) => upQ(i, (q) => ({ options: q.options.map((x) => (x.id === o.id ? { ...x, text: e.target.value } : x)) }))} />
                    <button className="icon" disabled={q.options.length <= 2} title="Delete option"
                      onClick={() => upQ(i, (q) => ({ options: q.options.filter((x) => x.id !== o.id), logic: q.logic.filter((r) => r.optionId !== o.id) }))}>✕</button>
                  </div>
                ))}
                <button className="btn" onClick={() => upQ(i, (q) => ({ options: [...q.options, newOpt(`Option ${q.options.length + 1}`)] }))}>+ Add option</button>
                <Field label="Additional comments" type="bool" value={q.comments} onChange={(v) => upQ(i, () => ({ comments: v }))} />

                <label className="lbl">Logic (preview simulates it)</label>
                {q.logic.map((r) => (
                  <div className="rule" key={r.id}>
                    <span>If</span>
                    <select value={r.optionId} onChange={(e) => upQ(i, (q) => ({ logic: q.logic.map((x) => (x.id === r.id ? { ...x, optionId: e.target.value } : x)) }))}>
                      {q.options.map((o, n) => <option key={o.id} value={o.id}>{o.text || `Option ${n + 1}`}</option>)}
                    </select>
                    <span>go to</span>
                    <select value={r.goTo} onChange={(e) => upQ(i, (q) => ({ logic: q.logic.map((x) => (x.id === r.id ? { ...x, goTo: e.target.value } : x)) }))}>
                      <option value="next">Next question</option>
                      {c.questions.map((_, j) => j !== i && <option key={j} value={String(j)}>Question {j + 1}</option>)}
                      {ty.enabled && <option value="thanks">Thank you page</option>}
                      <option value="end">End survey</option>
                    </select>
                    <button className="icon" onClick={() => upQ(i, (q) => ({ logic: q.logic.filter((x) => x.id !== r.id) }))}>✕</button>
                  </div>
                ))}
                <button className="btn" onClick={() => upQ(i, (q) => ({ logic: [...q.logic, { id: uid(), optionId: q.options[0].id, goTo: 'next' }] }))}>+ Add condition</button>
                <Field label="Submit button text" type="text" value={q.submitText} onChange={(v) => upQ(i, () => ({ submitText: v }))} />
              </div>
            )}
          </section>
        );
      })}

      <section className="card-s">
        <Field label="Thank you page" type="bool" value={ty.enabled} onChange={(v) => { setTY({ enabled: v }); if (v) setPage('thanks'); else if (page === 'thanks') setPage(0); }} />
        {ty.enabled && (
          <div className="stack">
            <div className="fld">
              <label>Media (PNG, JPG, JPEG, GIF, Lottie .json)</label>
              <input type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={uploadMedia} />
              {ty.media && <div className="hint">{ty.media.name} <button className="link" onClick={() => setTY({ media: null })}>Remove</button></div>}
            </div>
            <Field label="Title" type="text" value={ty.title} onChange={(v) => setTY({ title: v })} />
            <Field label="Subtitle" type="area" value={ty.subtitle} onChange={(v) => setTY({ subtitle: v })} />
            <Field label="CTA button text" type="text" value={ty.ctaText} onChange={(v) => setTY({ ctaText: v })} />
            <Field label="Redirect" type="select" value={ty.redirect} opts={[{ v: 'close', l: 'Close survey' }, { v: 'url', l: 'URL' }]} onChange={(v) => setTY({ redirect: v })} />
            {ty.redirect === 'url' && <Field label="URL" type="text" value={ty.redirectUrl} onChange={(v) => setTY({ redirectUrl: v })} />}
          </div>
        )}
      </section>
    </div>
  );
}
