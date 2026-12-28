import { Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './HomePage.jsx';
import AboutPage from './AboutPage.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import '../lab10/styles.css';
import './styles.css';

export default function App() {
  return (
    <div className="router-demo">
      <nav>
        <NavLink to="/lab/11" end>Home</NavLink>
        <NavLink to="/lab/11/about">About</NavLink>
        <NavLink to="/lab/11/unknown">404</NavLink>
      </nav>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}
