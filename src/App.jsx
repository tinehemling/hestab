import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import PageLayout from './components/PageLayout.jsx';
import site from './content/site.json';
import { notFound, pageRoutes } from './content/pages.js';

export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">{site.skipLinkText}</a>
      <Header />
      <main id="main">
        <Routes>
          {pageRoutes.map(({ path, content }) => (
            <Route key={path} path={path} element={<PageLayout content={content} />} />
          ))}
          <Route path="*" element={<PageLayout content={notFound} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
