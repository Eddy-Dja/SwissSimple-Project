import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  /** Titre de l'onglet + partages (~65 car. max) */
  title: string;
  /** Description pour Google (~155 car. max) */
  description: string;
  /** Chemin FR de la page, ex. '/assurance' (SANS préfixe /de) */
  path?: string;
  /** JSON-LD schema.org pour cette page (objet ou tableau d'objets) */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Page privée : ajoute <meta name="robots" content="noindex,nofollow"> */
  noindex?: boolean;
  /** Image de partage propre à la page (URL absolue). Défaut : og-image.jpg */
  image?: string;
}

const SITE_URL = 'https://swisssimple.ch';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export default function SEO({
  title,
  description,
  path = '/',
  jsonLd,
  noindex = false,
  image,
}: SEOProps) {
  
  const { pathname } = useLocation();
  const isDe = pathname === '/de' || pathname.startsWith('/de/');

  // Garde-fou : accepte '/assurance' mais neutralise '/de/assurance'
  // (le préfixe /de est ajouté ici). Évite /de/de/assurance.
  const withoutDe = path.replace(/^\/de(?=\/|$)/, '');
  const frPath = withoutDe === '/' || withoutDe === '' ? '' : withoutDe;

  // Chaque version linguistique a SA propre URL canonique + les deux alternates.
  const frUrl = `${SITE_URL}${frPath}`;
  const deUrl = `${SITE_URL}/de${frPath}`;
  const canonical = isDe ? deUrl : frUrl;
  const locale = isDe ? 'de_CH' : 'fr_CH';
  const ogImage = image ?? DEFAULT_OG_IMAGE;

  return (
    <Helmet>
      <html lang={isDe ? 'de' : 'fr'} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      {/* Versions linguistiques : fr (racine), de (/de/...), x-default = fr */}
      <link rel="alternate" hrefLang="fr" href={frUrl} />
      <link rel="alternate" hrefLang="de" href={deUrl} />
      <link rel="alternate" hrefLang="x-default" href={frUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="SwissSimple" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="2400" />
      <meta property="og:image:height" content="1260" />
      <meta property="og:locale" content={locale} />
      <meta property="og:locale:alternate" content={isDe ? 'fr_CH' : 'de_CH'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}