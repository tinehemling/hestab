import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import site from './content/site.json';
import './styles.css';

document.title = site.metadata.title;
const metaDescription = document.querySelector('meta[name="description"]');
if (!metaDescription) {
  throw new Error('Missing description meta tag in index.html');
}
metaDescription.setAttribute('content', site.metadata.description);

const root = createRoot(document.getElementById('root'));
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

root.render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);