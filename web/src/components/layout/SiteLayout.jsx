import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import DesignSwitcher from '../DesignSwitcher.jsx';
import Cursor from '../Cursor.jsx';
import { fx } from '../../data/effects.js';
import { isRich } from '../../lib/device.js';
import { useLenis, scrollToTarget } from '../SmoothScroll.jsx';

export default function SiteLayout() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  // New page: jump to top, or to the #section in the URL. Pages load on demand, so the
  // section may not exist yet: look again for a moment before giving up.
  useEffect(() => {
    if (!hash) {
      scrollToTarget(lenis, 0, { immediate: true });
      return undefined;
    }
    let tries = 0;
    let t = 0;
    const find = () => {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        t = setTimeout(() => scrollToTarget(lenis, el, { offset: -96 }), 60);
        return;
      }
      if (tries++ === 0) scrollToTarget(lenis, 0, { immediate: true });
      if (tries < 30) t = setTimeout(find, 50);
    };
    find();
    return () => clearTimeout(t);
  }, [pathname, hash, lenis]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <DesignSwitcher />
      {isRich() && fx('cursor') && <Cursor />}
    </>
  );
}
