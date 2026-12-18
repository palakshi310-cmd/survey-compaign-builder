// Reusable control used by both the Content and Styling tabs.
export default function Field({ label, type, value, onChange, opts }) {
  let input;
  if (type === 'bool')
    input = <label className="sw"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} /><span /></label>;
  else if (type === 'color')
    input = <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />;
  else if (type === 'num')
    input = <input type="number" value={value} {...opts} onChange={(e) => onChange(e.target.value === '' ? 0 : +e.target.value)} />;
  else if (type === 'select')
    input = (
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {opts.map((o) => { const x = typeof o === 'object' ? o : { v: o, l: o }; return <option key={x.v} value={x.v}>{x.l}</option>; })}
      </select>
    );
  else if (type === 'area')
    input = <textarea rows={2} value={value} onChange={(e) => onChange(e.target.value)} />;
  else if (type === 'file')
    input = (
      <div className="file">
        {value && <img src={value} alt="" />}
        <input type="file" accept={opts?.accept} onChange={(e) => {
          const file = e.target.files[0]; if (!file) return;
          const r = new FileReader(); r.onload = () => onChange(r.result); r.readAsDataURL(file);
        }} />
        {value && <button className="link" onClick={() => onChange(null)}>Remove</button>}
      </div>
    );
  else input = <input type="text" value={value} placeholder={opts?.placeholder} onChange={(e) => onChange(e.target.value)} />;
  return <div className={'fld' + (type === 'bool' ? ' row' : '')}><label>{label}</label>{input}</div>;
}
