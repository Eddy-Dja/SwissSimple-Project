import type { CSSProperties } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Assurance from '../modules/assurance_maladie/Assurance';
import './BrandedPage.css';

interface Brand {
  name: string;
  color: string;
  demo?: boolean;
}

// Les marques vivront ici pour l'instant. Plus tard: lecture par slug dans Supabase.
const BRANDS: Record<string, Brand> = {
  demo: { name: 'Courtage Léman SA', color: '#0F766E', demo: true },
};

export default function BrandedPage() {
  const { slug = '' } = useParams();
  const brand = BRANDS[slug];

  if (!brand) {
    return (
      <div className="branded-missing">
        <p>Cette page n'existe pas.</p>
        <Link to="/courtiers">Retour</Link>
      </div>
    );
  }

  return (
    <div className="branded" style={{ '--brand': brand.color } as CSSProperties}>
      <Helmet>
        <meta name="robots" content="noindex,nofollow" />
        <title>{brand.name}</title>
      </Helmet>

      {brand.demo && (
        <div className="branded-demo-bar" role="note">
          Exemple de marque blanche, marque fictive
        </div>
      )}

      <header className="branded-header">
        <span className="branded-name">{brand.name}</span>
        <span className="branded-tag">Comparateur de primes LAMal 2027</span>
      </header>

      <main className="branded-main">
        <Assurance />
      </main>

      <footer className="branded-footer">
        {brand.name} · Primes de l'assurance de base, données OFSP
      </footer>
    </div>
  );
}