import {
  useState,
  useEffect,
  useLayoutEffect,
  type CSSProperties,
  type FormEvent,
} from 'react';
import { useParams, Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import Assurance from '../modules/assurance_maladie/Assurance';
import './BrandedPage.css';

const CAL_URL = 'https://cal.com/edgard-djahoui/courtiers';

interface Brand {
  name: string;
  color: string;
  demo?: boolean;
}

// Les marques vivront ici pour l'instant. Plus tard: lecture par slug dans Supabase.
const BRANDS: Record<string, Brand> = {
  demo: { name: 'Courtage Léman SA', color: '#0F766E', demo: true },
};

const COPY = {
  fr: {
    demoBar: 'Exemple de marque blanche, marque fictive',
    demoBarCta: "Voir l'offre pour les courtiers",
    tag: 'Comparateur de primes LAMal 2027',
    aboutTitle: 'Le cabinet',
    aboutText:
      "Courtage Léman SA accompagne les particuliers, les familles et les indépendants de la région lémanique. Assurance maladie et prévoyance, un seul interlocuteur, et des chiffres avant les décisions.",
    contactTitle: 'Être rappelé',
    contactText:
      'Laissez votre nom et un numéro. Le cabinet vous rappelle sous un jour ouvré.',
    demoNote:
      'Page de démonstration. Les informations saisies, y compris votre nom et votre numéro de téléphone, ne sont ni envoyées ni conservées.',
    name: 'Nom',
    phone: 'Téléphone',
    message: 'Votre question',
    submit: 'Envoyer',
    sent: "Démonstration, aucune donnée n'a été envoyée.",
    coords:
      'Démonstration : les coordonnées du cabinet apparaissent ici sur la page livrée.',
    demoBook: 'Réserver une démonstration',
    footer: "Primes de l'assurance de base, données OFSP",
    footerNote: "Démonstration, aucune donnée n'est collectée.",
    notFound: "Cette page n'existe pas.",
    backHome: 'Retour',
    theme: 'Mode clair ou sombre',
  },
  de: {
    demoBar: 'Beispiel einer Whitelabel-Seite, fiktive Marke',
    demoBarCta: 'Das Angebot für Broker ansehen',
    tag: 'LAMal-Prämienvergleich 2027',
    aboutTitle: 'Das Brokerbüro',
    aboutText:
      'Courtage Léman SA begleitet Privatpersonen, Familien und Selbstständige der Region Léman. Krankenversicherung und Vorsorge, ein Ansprechpartner, und Zahlen vor den Entscheidungen.',
    contactTitle: 'Rückruf anfordern',
    contactText:
      'Hinterlassen Sie Ihren Namen und eine Nummer. Das Büro ruft Sie an einem Werktag zurück.',
    demoNote:
      'Demo-Seite. Die eingegebenen Daten, auch Ihr Name und Ihre Telefonnummer, werden weder gesendet noch gespeichert.',
    name: 'Name',
    phone: 'Telefon',
    message: 'Ihre Frage',
    submit: 'Senden',
    sent: 'Demo, es wurden keine Daten gesendet.',
    coords:
      'Demo: Die Kontaktdaten des Büros erscheinen hier auf der gelieferten Seite.',
    demoBook: 'Eine Demo buchen',
    footer: 'Prämien der Grundversicherung, BAG-Daten',
    footerNote: 'Demo, es werden keine Daten erfasst.',
    notFound: 'Diese Seite existiert nicht.',
    backHome: 'Zurück',
    theme: 'Heller oder dunkler Modus',
  },
} as const;

export default function BrandedPage() {
  const { slug = '' } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();

  const brand = BRANDS[slug];

  // L'URL est la source de vérité, comme partout sur le site.
  const isDe = pathname === '/de' || pathname.startsWith('/de/');
  const base = isDe ? '/de' : '';
  const c = isDe ? COPY.de : COPY.fr;

  const [sent, setSent] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Même classe et même clé que GlobalToolbar, pour partager le choix du site.
  useLayoutEffect(() => {
    document.body.classList.toggle('dark-mode', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      /* navigation privée : on ignore */
    }
  }, [isDark]);

  // Onglet : l'icône du site n'a rien à faire sur une page de marque blanche.
  useEffect(() => {
    if (!brand) return;
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) return;
    const previous = link.href;
    const initials = brand.name
      .split(/\s+/)
      .map((w) => w[0] ?? '')
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      `<rect width="32" height="32" rx="7" fill="${brand.color}"/>` +
      '<text x="16" y="22" text-anchor="middle" font-family="Helvetica,Arial,sans-serif"' +
      ` font-size="15" font-weight="700" fill="#ffffff">${initials}</text></svg>`;
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    return () => {
      link.href = previous;
    };
  }, [brand]);

  // Le comparateur pose son propre titre SEO. On le remplace par la marque,
  // et on signale la démo dans l'onglet.
  useEffect(() => {
    if (!brand) return;
    const label = brand.demo ? (isDe ? 'Demo' : 'Démo') : '';
    document.title = label ? `${label} · ${brand.name}` : brand.name;
  }, [brand, isDe]);

  const toggleLanguage = () => {
    if (isDe) {
      navigate((pathname.slice(3) || '/') + search + hash);
    } else {
      navigate(`/de${pathname}${search}${hash}`);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (!brand) {
    return (
      <div className="branded-missing">
        <p>{c.notFound}</p>
        <Link to={`${base}/courtiers`}>{c.backHome}</Link>
      </div>
    );
  }

  const tabTitle = brand.demo ? `${isDe ? 'Demo' : 'Démo'} · ${brand.name}` : brand.name;

  return (
    <div className="branded" style={{ '--brand': brand.color } as CSSProperties}>
      <Helmet>
        <meta name="robots" content="noindex,nofollow" />
        <title>{tabTitle}</title>
      </Helmet>

      {brand.demo && (
        <div className="branded-demo-bar">
          <Link
            className="toolbar-btn branded-offer-btn branded-offer-btn--left"
            to={`${base}/courtiers`}
          >
            {c.demoBarCta}
          </Link>

          <span className="branded-demo-text">{c.demoBar}</span>

          <a
            className="toolbar-btn branded-offer-btn branded-offer-btn--right"
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.demoBook}
          </a>
        </div>
      )}

      <header className="branded-header">
        <span className="branded-name">{brand.name}</span>

        <div className="branded-tools">
          <span className="branded-tag">{c.tag}</span>
          <button
            type="button"
            className="toolbar-btn dark-toggle-btn"
            onClick={() => setIsDark((v) => !v)}
            aria-label={c.theme}
            title={c.theme}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
          <button
            type="button"
            className="toolbar-btn"
            onClick={toggleLanguage}
            aria-label={isDe ? 'Français' : 'Deutsch'}
          >
            {isDe ? 'FR' : 'DE'}
          </button>
        </div>
      </header>

      <main className="branded-main">
        {/* hideWarning : le comparateur n'affiche plus son avertissement,
            on le replace plus bas, après les blocs du cabinet. */}
        <div className="branded-calc">
          <Assurance hideWarning />
        </div>

        <section className="branded-block">
          <h2 className="branded-h2">{c.aboutTitle}</h2>
          <p className="branded-p">{c.aboutText}</p>
        </section>

        <section className="branded-block">
          <h2 className="branded-h2">{c.contactTitle}</h2>
          <p className="branded-p">{c.contactText}</p>

          {brand.demo && <p className="branded-demo-note">{c.demoNote}</p>}

          <form className="branded-form" onSubmit={handleSubmit}>
            <div className="branded-field">
              <label htmlFor="demo-name">{c.name}</label>
              <input id="demo-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="branded-field">
              <label htmlFor="demo-phone">{c.phone}</label>
              <input id="demo-phone" name="phone" type="tel" autoComplete="tel" required />
            </div>
            <div className="branded-field">
              <label htmlFor="demo-message">{c.message}</label>
              <textarea id="demo-message" name="message" rows={3} />
            </div>
            <button type="submit" className="branded-submit">{c.submit}</button>
            {sent && (
              <p className="branded-form-note" role="status">
                {c.sent}
              </p>
            )}
          </form>

          <p className="branded-coords">{c.coords}</p>
        </section>

        <div className="branded-warning">
          <div className="avertissement-legal">
            <span className="titre-avertissement">⚖️ {t('hub.warning_title')}</span>
            <span className="texte-avertissement">{t('assurance.warning')}</span>
          </div>
        </div>
      </main>

      <footer className="branded-footer">
        <p>{brand.name} · {c.footer}</p>
        {brand.demo && <p className="branded-footer-note">{c.footerNote}</p>}
      </footer>
    </div>
  );
}