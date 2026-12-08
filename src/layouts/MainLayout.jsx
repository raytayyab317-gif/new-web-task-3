import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { ROUTE_META } from '../data/learnlyData';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = meta.title;

    const existingIcons = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]');
    existingIcons.forEach((node) => node.remove());

    ['icon', 'shortcut icon'].forEach((rel) => {
      const link = document.createElement('link');
      link.setAttribute('rel', rel);
      link.setAttribute('type', 'image/svg+xml');
      link.setAttribute('href', meta.favicon);
      document.head.appendChild(link);
    });

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
