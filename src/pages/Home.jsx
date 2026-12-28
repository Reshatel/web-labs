import { useState } from 'react';
import { Link } from 'react-router-dom';
import { labs, tags } from '../data/labs.js';
import Reveal from '../components/Reveal.jsx';

export default function Home() {
  const [filter, setFilter] = useState('all');
  const shown = filter === 'all' ? labs : labs.filter((lab) => lab.tag === filter);

  return (
    <div className="home">
      <section className="hero">
        <i className="shape s1" />
        <i className="shape s2" />
        <i className="shape s3" />
        <div className="hero-text">
          <p className="eyebrow">ЦДУ ім. В. Винниченка · Кафедра ІЦТ</p>
          <h1>Сучасні веб-технології</h1>
          <p className="lead">Лабораторні роботи 1–13: від семантичного HTML до full stack на React та Express. Кожна робота — окрема сторінка з робочим результатом, кодом і відповідями на контрольні запитання.</p>
          <div className="hero-meta">
            <span>Максим Остапчук</span>
            <span>Frontend Developer · СКЛОРЕСУРС</span>
            <span>13 робіт</span>
          </div>
        </div>
      </section>
      <div className="filters">
        <button className={`chip-filter ripple ${filter === 'all' ? 'on' : ''}`} onClick={() => setFilter('all')}>Усі</button>
        {Object.entries(tags).map(([id, tag]) => (
          <button
            key={id}
            className={`chip-filter ripple ${filter === id ? 'on' : ''}`}
            style={{ '--chip': tag.color }}
            onClick={() => setFilter(id)}
          >
            {tag.name}
          </button>
        ))}
      </div>
      <div className="tiles" key={filter}>
        {shown.map((lab, index) => (
          <Reveal key={lab.n} delay={(index % 4) * 60}>
            <Link to={`/lab/${lab.n}`} className="tile ripple" style={{ '--accent': tags[lab.tag].color }}>
              <span className="tile-n">{String(lab.n).padStart(2, '0')}</span>
              <span className="tile-tag">{tags[lab.tag].name}</span>
              <h3>{lab.title}</h3>
              <p>{lab.topic}</p>
              <span className="tile-go">Відкрити →</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
