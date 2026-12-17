import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import PageLayout from './components/PageLayout.jsx';
import site from './content/site.json';
import home from './content/home.json';
import about from './content/about.json';
import what from './content/what.json';
import whenItHelps from './content/whenItHelps.json';
import whenToAvoid from './content/whenToAvoid.json';
import possibleCauses from './content/possibleCauses.json';
import contact from './content/contact.json';
import notFound from './content/notFound.json';

export default function App() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">{site.skipLinkText}</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<PageLayout content={home} />} />
                    <Route path="/about" element={<PageLayout content={about} />} />
                    <Route path="/what" element={<PageLayout content={what} />} />
                    <Route path="/when-it-helps" element={<PageLayout content={whenItHelps} />} />
                    <Route path="/when-to-avoid" element={<PageLayout content={whenToAvoid} />} />
                    <Route path="/possible-causes" element={<PageLayout content={possibleCauses} />} />
                    <Route path="/contact" element={<PageLayout content={contact} />} />
                    <Route path="*" element={<PageLayout content={notFound} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
