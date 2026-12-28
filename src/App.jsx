import { Routes, Route, useLocation } from 'react-router-dom';
import Shell from './components/Shell.jsx';
import Home from './pages/Home.jsx';
import LabPage from './pages/LabPage.jsx';

export default function App() {
  const location = useLocation();
  const section = location.pathname.split('/').slice(0, 3).join('/');

  return (
    <Shell>
      <div className="page" key={section}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lab/:n/*" element={<LabPage />} />
          <Route path="*" element={<LabPage />} />
        </Routes>
      </div>
    </Shell>
  );
}
