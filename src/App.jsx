import { useState, useEffect } from 'react';
import ContentTab from './components/ContentTab';
import StylingTab from './components/StylingTab';
import Preview from './components/Preview';
import Toolbar from './components/Toolbar';
import { initialConfig, normalize } from './defaults';
import { withPreset } from './schema';

const KEY = 'survey-builder-config-v1';
const load = () => {
  try { const s = JSON.parse(localStorage.getItem(KEY)); return s?.content && s?.style ? normalize(s) : initialConfig; }
  catch { return initialConfig; }
};

export default function App() {
  const [config, setConfig] = useState(load);
  const [tab, setTab] = useState('content');
  const [page, setPage] = useState(0);
  const { content, style } = config;

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(config)); } catch { /* storage full: ignore */ } }, [config]);

  const pg = page === 'thanks' && content.thankYou.enabled ? 'thanks' : Math.min(page === 'thanks' ? 0 : page, content.numPages - 1);
  const setContent = (fn) => setConfig((c) => ({ ...c, content: fn(c.content) }));
  const setStyle = (g, k, v) => setConfig((c) => ({ ...c, style: { ...c.style, [g]: { ...c.style[g], [k]: v } } }));
  const applyPreset = (name) => setConfig((c) => ({ ...c, style: withPreset(name) }));
  const onImport = (j) => { if (!j?.content || !j?.style) return alert('Invalid campaign file'); setConfig(normalize(j)); setPage(0); };
  const onReset = () => { if (confirm('Reset everything to defaults?')) { setConfig(initialConfig); setPage(0); } };

  return (
    <div className="app">
      <aside className="panel">
        <header>
          <div className="brand"><div className="logo">S</div><h1>Survey Campaign Builder</h1><Toolbar config={config} onImport={onImport} onReset={onReset} /></div>
          <div className="tabs" role="tablist">
            {['content', 'styling'].map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t === 'content' ? 'Content' : 'Styling'}</button>
            ))}
          </div>
        </header>
        <div className="body">
          {tab === 'content'
            ? <ContentTab content={content} setContent={setContent} page={pg} setPage={setPage} />
            : <StylingTab style={style} setStyle={setStyle} setPage={setPage} tyEnabled={content.thankYou.enabled} applyPreset={applyPreset} />}
        </div>
      </aside>
      <main className="stage">
        <div className="pills">
          {content.questions.map((q, i) => <button key={q.id} className={pg === i ? 'on' : ''} onClick={() => setPage(i)}>Q{i + 1}</button>)}
          {content.thankYou.enabled && <button className={pg === 'thanks' ? 'on' : ''} onClick={() => setPage('thanks')}>Thank you</button>}
        </div>
        <Preview config={config} page={pg} setPage={setPage} />
      </main>
    </div>
  );
}
