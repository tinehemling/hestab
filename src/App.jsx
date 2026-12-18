import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ContactLinks from './components/ContactLinks.jsx';
import PageLayout from './components/PageLayout.jsx';
import site from './content/site.json';
import { notFound, pageRoutes } from './content/pages.js';

export default function App() {
  const { pathname } = useLocation();

  return (
    <div className={pathname === '/' ? 'site home-page' : 'site'}>
      <a className="skip-link" href="#main">{site.skipLinkText}</a>
      <Header />
      <main id="main">
        <Routes>
          {pageRoutes.map(({ path, content }) => (
            <Route
              key={path}
              path={path}
              element={path === '/contact' ? (
                <PageLayout content={content}>
                  <ContactLinks
                    label={site.footer.contactLinksLabel}
                    items={site.footer.contactLinks}
                  />
                </PageLayout>
              ) : (
                <PageLayout content={content} />
              )}
            />
          ))}
          <Route path="*" element={<PageLayout content={notFound} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
