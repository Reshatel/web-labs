import { useState } from 'react';

export default function CodeTabs({ files }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = files[Math.min(active, files.length - 1)];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-box">
      <div className="code-bar">
        <div className="code-tabs">
          {files.map((file, index) => (
            <button
              key={file.name}
              className={index === active ? 'on' : ''}
              onClick={() => setActive(index)}
            >
              {file.name}
            </button>
          ))}
        </div>
        <button className="copy-btn" onClick={copy}>{copied ? 'Скопійовано' : 'Копіювати'}</button>
      </div>
      <pre key={current.name}><code>{current.code}</code></pre>
    </div>
  );
}
