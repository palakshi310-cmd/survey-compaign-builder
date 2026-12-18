import { useRef } from 'react';

export default function Toolbar({ config, onImport, onReset }) {
  const ref = useRef();
  const exportJson = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = 'survey-campaign.json'; a.click(); URL.revokeObjectURL(url);
  };
  const imp = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { onImport(JSON.parse(r.result)); } catch { alert('Invalid campaign file'); } };
    r.readAsText(f); e.target.value = '';
  };
  return (
    <div className="toolbar">
      <span className="saved">Autosaved</span>
      <button onClick={exportJson}>Export</button>
      <button onClick={() => ref.current.click()}>Import</button>
      <input ref={ref} type="file" accept=".json" hidden onChange={imp} />
      <button onClick={onReset}>Reset</button>
    </div>
  );
}
