import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { labs, tags } from '../data/labs.js';

export default function Shell({ children }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname.split('/').slice(0, 3).join('/')]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      return;
    }
  }, [dark]);

  return (
    <div className="shell">
      <header className="topbar">
        <button className="icon-btn menu-btn ripple" onClick={() => setOpen(!open)} aria-label="Меню">
          <span className={`burger ${open ? 'x' : ''}`} />
        </button>
        <Link to="/" className="brand">
          <span className="brand-mark">&lt;/&gt;</span>
          <span className="brand-text">Сучасні веб-технології</span>
        </Link>
        <button className="icon-btn ripple" onClick={() => setDark(!dark)} aria-label="Тема">
          <span className={`theme-ico ${dark ? 'moon' : 'sun'}`} />
        </button>
      </header>
      <div className={`scrim ${open ? 'on' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? 'open' : ''}`}>
        <NavLink to="/" end className="drawer-link ripple">
          <span className="num home">⌂</span>
          <span>Головна</span>
        </NavLink>
        <p className="drawer-title">Лабораторні роботи</p>
        {labs.map((lab) => (
          <NavLink key={lab.n} to={`/lab/${lab.n}`} className="drawer-link ripple">
            <span className="num" style={{ background: tags[lab.tag].color }}>{lab.n}</span>
            <span>{lab.title}</span>
          </NavLink>
        ))}
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
