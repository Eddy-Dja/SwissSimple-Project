// src/components/ScrollToTop.tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function stripLang(pathname: string): string {
  return pathname.replace(/^\/de(\/|$)/, '/');
}

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // On remonte uniquement si le chemin "métier" change (pas juste la langue)
    const previousPath = sessionStorage.getItem('previousPath') || '';
    const currentNormalized = stripLang(pathname);
    const previousNormalized = stripLang(previousPath);

    if (currentNormalized !== previousNormalized) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    sessionStorage.setItem('previousPath', pathname);
  }, [pathname]);

  return null;
}