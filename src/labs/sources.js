import { lazy } from 'react';
import app9 from './lab9/App.jsx?raw';
import css9 from './lab9/styles.css?raw';
import app10 from './lab10/App.jsx?raw';
import form10 from './lab10/TodoForm.jsx?raw';
import list10 from './lab10/TodoList.jsx?raw';
import item10 from './lab10/TodoItem.jsx?raw';
import css10 from './lab10/styles.css?raw';
import app11 from './lab11/App.jsx?raw';
import home11 from './lab11/HomePage.jsx?raw';
import about11 from './lab11/AboutPage.jsx?raw';
import nf11 from './lab11/NotFoundPage.jsx?raw';
import server12 from '../../api/index.js?raw';
import dev12 from '../../api/dev.js?raw';
import tester12 from './lab12/Tester.jsx?raw';
import app13 from './lab13/App.jsx?raw';

export const reactDemos = {
  9: lazy(() => import('./lab9/App.jsx')),
  10: lazy(() => import('./lab10/App.jsx')),
  11: lazy(() => import('./lab11/App.jsx')),
  12: lazy(() => import('./lab12/Tester.jsx')),
  13: lazy(() => import('./lab13/App.jsx')),
};

export const reactSources = {
  9: [
    { name: 'App.jsx', code: app9 },
    { name: 'styles.css', code: css9 },
  ],
  10: [
    { name: 'App.jsx', code: app10 },
    { name: 'TodoForm.jsx', code: form10 },
    { name: 'TodoList.jsx', code: list10 },
    { name: 'TodoItem.jsx', code: item10 },
    { name: 'styles.css', code: css10 },
  ],
  11: [
    { name: 'App.jsx', code: app11 },
    { name: 'HomePage.jsx', code: home11 },
    { name: 'AboutPage.jsx', code: about11 },
    { name: 'NotFoundPage.jsx', code: nf11 },
  ],
  12: [
    { name: 'api/index.js', code: server12 },
    { name: 'api/dev.js', code: dev12 },
    { name: 'Tester.jsx', code: tester12 },
  ],
  13: [
    { name: 'App.jsx', code: app13 },
    { name: 'api/index.js', code: server12 },
  ],
};
