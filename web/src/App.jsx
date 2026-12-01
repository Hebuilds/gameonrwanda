import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import { MotionConfig } from 'motion/react';
import SmoothScroll from './components/SmoothScroll.jsx';
import SiteLayout from './components/layout/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import Placeholder from './pages/Placeholder.jsx';

// The home page ships in the first bundle; other pages load when visited.
const Season = lazy(() => import('./pages/Season.jsx'));
const Events = lazy(() => import('./pages/Events.jsx'));

// Holds the page's height while its code loads, so the footer doesn't jump up.
const page = (el) => <Suspense fallback={<div className="min-h-[100svh]" aria-busy="true" />}>{el}</Suspense>;

// Pages not yet built show a placeholder (pass 2: league pages, pass 3: organisation pages).
const later = [
  ['games/:id', 'Game Centre', 2],
  ['stats', 'Stats', 2],
  ['teams', 'Teams', 2],
  ['teams/:slug', 'Team', 2],
  ['players', 'Players', 2],
  ['players/:slug', 'Player', 2],
  ['history', 'History', 2],
  ['news', 'News', 3],
  ['news/:slug', 'Story', 3],
  ['media', 'Media', 3],
  ['sport-saves-lives', 'Sport Saves Lives', 3],
  ['about', 'About', 3],
  ['partners', 'Partners', 3],
  ['contact', 'Contact', 3],
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="rcl" element={page(<Season />)} />
            <Route path="events" element={page(<Events />)} />
            {/* The season page now holds games and standings, Okapi-style. */}
            <Route path="games" element={<Navigate to="/rcl?season=2026#games" replace />} />
            <Route path="standings" element={<Navigate to="/rcl?season=2026#standings" replace />} />
            {later.map(([path, title, pass]) => (
              <Route key={path} path={path} element={<Placeholder title={title} pass={pass} />} />
            ))}
            <Route path="*" element={<Placeholder title="Page not found" notFound />} />
          </Route>
        </Routes>
      </SmoothScroll>
    </MotionConfig>
  );
}
