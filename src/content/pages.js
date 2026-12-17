import about from './about.json';
import contact from './contact.json';
import home from './home.json';
import possibleCauses from './possibleCauses.json';
import what from './what.json';
import whenItHelps from './whenItHelps.json';
import whenToAvoid from './whenToAvoid.json';
import notFound from './notFound.json';

export const pageRoutes = [
  { path: '/', content: home },
  { path: '/about', content: about },
  { path: '/what', content: what },
  { path: '/when-it-helps', content: whenItHelps },
  { path: '/when-to-avoid', content: whenToAvoid },
  { path: '/possible-causes', content: possibleCauses },
  { path: '/contact', content: contact },
];

export { notFound };
