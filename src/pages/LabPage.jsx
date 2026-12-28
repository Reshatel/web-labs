import { Suspense, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { labs, tags } from '../data/labs.js';
import { reactDemos, reactSources } from '../labs/sources.js';
import CodeTabs from '../components/CodeTabs.jsx';
import Accordion from '../components/Accordion.jsx';
import Frame from '../components/Frame.jsx';
import useStaticSource from '../components/useStaticSource.js';

const tabs = [
  ['demo', 'Результат'],
  ['code', 'Код'],
  ['qa', 'Контрольні запитання'],
];

function StaticCode({ lab }) {
  const sources = useStaticSource(lab.dir, lab.files);
  if (!sources) return <p className="muted">Завантаження коду...</p>;
  return <CodeTabs files={sources} />;
}

function Demo({ lab }) {
  if (lab.dir) return <Frame dir={lab.dir} resizable={lab.resizable} />;
  const Component = reactDemos[lab.n];
  return (
    <div className="react-stage">
      <Suspense fallback={<p className="muted">Завантаження...</p>}>
        <Component />
      </Suspense>
    </div>
  );
}

export default function LabPage() {
  const { n } = useParams();
  const lab = labs.find((item) => String(item.n) === n);
  const [tab, setTab] = useState('demo');

  if (!lab) {
    return (
      <div className="notfound">
        <h1>404</h1>
        <p>Такої лабораторної немає.</p>
        <Link to="/" className="btn">На головну</Link>
      </div>
    );
  }

  const prev = labs.find((item) => item.n === lab.n - 1);
  const next = labs.find((item) => item.n === lab.n + 1);
  const tag = tags[lab.tag];

  return (
    <article className="lab" key={lab.n} style={{ '--accent': tag.color }}>
      <header className="lab-head">
        <span className="lab-num">{String(lab.n).padStart(2, '0')}</span>
        <div>
          <span className="lab-tag">{tag.name}</span>
          <h1>{lab.title}</h1>
          <p className="lab-topic">{lab.topic}</p>
        </div>
      </header>
      <p className="lab-goal"><b>Мета.</b> {lab.goal}</p>
      <div className="tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" className={`tab ripple ${tab === id ? 'on' : ''}`} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
        <i className="tab-ink" style={{ transform: `translateX(${tabs.findIndex(([id]) => id === tab) * 100}%)` }} />
      </div>
      <section className="tab-panel" key={tab}>
        {tab === 'demo' && <Demo lab={lab} />}
        {tab === 'code' && (lab.dir ? <StaticCode lab={lab} /> : <CodeTabs files={reactSources[lab.n]} />)}
        {tab === 'qa' && <Accordion items={lab.qa} />}
      </section>
      <nav className="pager">
        {prev ? <Link to={`/lab/${prev.n}`} className="btn ghost ripple">← {prev.title}</Link> : <span />}
        {next ? <Link to={`/lab/${next.n}`} className="btn ripple">{next.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
