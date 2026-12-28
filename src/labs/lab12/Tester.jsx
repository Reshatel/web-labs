import { useState } from 'react';
import './styles.css';

const presets = [
  { label: 'GET /api/todos', method: 'GET', path: '/api/todos', body: '' },
  { label: 'GET /api/todos/1', method: 'GET', path: '/api/todos/1', body: '' },
  { label: 'POST /api/todos', method: 'POST', path: '/api/todos', body: '{"title":"Нове завдання"}' },
  { label: 'PUT /api/todos/1', method: 'PUT', path: '/api/todos/1', body: '{"completed":true}' },
  { label: 'DELETE /api/todos/2', method: 'DELETE', path: '/api/todos/2', body: '' },
  { label: 'GET /api/todos/999', method: 'GET', path: '/api/todos/999', body: '' },
];

export default function Tester() {
  const [method, setMethod] = useState('GET');
  const [path, setPath] = useState('/api/todos');
  const [body, setBody] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const pick = (preset) => {
    setMethod(preset.method);
    setPath(preset.path);
    setBody(preset.body);
  };

  const send = async () => {
    setLoading(true);
    const started = performance.now();
    try {
      const options = { method, headers: {} };
      if (body && method !== 'GET' && method !== 'DELETE') {
        options.headers['Content-Type'] = 'application/json';
        options.body = body;
      }
      const response = await fetch(path, options);
      const text = await response.text();
      setResult({
        status: response.status,
        ok: response.ok,
        time: Math.round(performance.now() - started),
        text: text ? JSON.stringify(JSON.parse(text), null, 2) : '(порожня відповідь)',
      });
    } catch (error) {
      setResult({ status: 0, ok: false, time: 0, text: `Помилка: ${error.message}` });
    }
    setLoading(false);
  };

  return (
    <div className="api-tester">
      <div className="presets">
        {presets.map((preset) => (
          <button key={preset.label} className="chip" onClick={() => pick(preset)}>{preset.label}</button>
        ))}
      </div>
      <div className="request-row">
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          {['GET', 'POST', 'PUT', 'DELETE'].map((m) => <option key={m}>{m}</option>)}
        </select>
        <input value={path} onChange={(e) => setPath(e.target.value)} spellCheck="false" />
        <button className="send" onClick={send} disabled={loading}>{loading ? '...' : 'Надіслати'}</button>
      </div>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder='Тіло запиту (JSON), напр. {"title":"..."}'
        rows={3}
        spellCheck="false"
      />
      {result && (
        <div className="response" key={result.time + result.status}>
          <div className={`status ${result.ok ? 'ok' : 'fail'}`}>
            {result.status} · {result.time} мс
          </div>
          <pre>{result.text}</pre>
        </div>
      )}
    </div>
  );
}
