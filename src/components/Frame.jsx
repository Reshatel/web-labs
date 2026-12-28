import { useState } from 'react';

const viewports = [
  { id: 'mobile', label: 'Телефон', width: 375 },
  { id: 'tablet', label: 'Планшет', width: 768 },
  { id: 'desktop', label: 'Десктоп', width: null },
];

export default function Frame({ dir, resizable }) {
  const [view, setView] = useState('desktop');
  const width = viewports.find((v) => v.id === view).width;

  return (
    <div className="frame-wrap">
      <div className="frame-bar">
        <div className="seg">
          {(resizable ? viewports : viewports.slice(0, 0)).map((v) => (
            <button key={v.id} className={view === v.id ? 'on' : ''} onClick={() => setView(v.id)}>
              {v.label}{v.width ? ` ${v.width}` : ''}
            </button>
          ))}
        </div>
        <a className="open-link" href={`/${dir}/index.html`} target="_blank" rel="noopener noreferrer">Відкрити окремо ↗</a>
      </div>
      <div className="frame-stage">
        <iframe
          title={dir}
          src={`/${dir}/index.html`}
          style={{ width: width ? `${width}px` : '100%' }}
        />
      </div>
    </div>
  );
}
