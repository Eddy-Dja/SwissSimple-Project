import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Brokers.css';

const CAL_URL = 'https://cal.com/edgard-djahoui/courtiers';

const COPY = {
  fr: {
    metaTitle: 'Comparateur LAMal en marque blanche pour courtiers | SwissSimple',
    metaDesc:
      "Comparateur de primes LAMal 2027, données OFSP, exact au centime sur l'assurance de base. Livré en marque blanche sous votre nom en quatre semaines.",
    eyebrow: 'Pour les courtiers',
    title: 'Le comparateur de primes LAMal, sous votre nom',
    sub: "Primes 2027, données OFSP, exact au centime sur l'assurance de base. Tous les modèles, toutes les franchises. Livré en quatre semaines.",
    cta: 'Prendre quinze minutes',
    ctaAlt: 'Voir le comparateur',
    note: 'Sans engagement, visio de quinze minutes.',
    proofs: [
      { t: 'Données OFSP', d: 'Primes officielles 2027, mises à jour chaque année en octobre.' },
      { t: 'Exact au centime', d: "L'assurance de base est publique et approuvée, donc elle se calcule." },
      { t: 'Marque blanche', d: 'Votre nom, votre logo, votre couleur. Aucun élément SwissSimple visible.' },
    ],
    formatsTitle: 'Deux formats, un seul outil',
    formats: [
      {
        name: 'Version lien',
        setupLabel: 'Mise en place',
        setupPrice: '2 000 CHF',
        setupPoints: [
          'Lien contenant le logo et la couleur du cabinet',
          'Livrée en moins de quatre semaines',
        ],
        text: 'Une page en marque blanche à votre nom, que vous envoyez à vos clients. Aucun accès à votre site nécessaire.',
        monthlyLabel: 'Suivi',
        monthlyPrice: '200 CHF par mois',
        monthlyPoints: [
          'Mise à jour annuelle des primes',
          'Hébergement et support',
        ],
        highlight: false,
      },
      {
        name: 'Version intégrée',
        setupLabel: 'Mise en place',
        setupPrice: '3 500 CHF',
        setupPoints: [
          'Intégrée par iframe, sans accès au code',
          'Livrée en moins de quatre semaines',
        ],
        text: 'Le comparateur directement dans votre site, avec votre identité visuelle.',
        monthlyLabel: 'Suivi',
        monthlyPrice: '300 CHF par mois',
        monthlyPoints: [
          'Mise à jour annuelle des primes',
          'Hébergement et support',
        ],
        highlight: true,
      },
    ],
    switchNote:
      "Vous pouvez commencer par le lien et passer ensuite à l'intégration quand vous voulez : 1 500 CHF de différence, et 100 CHF de plus par mois.",
    demoTitle: 'Voir le comparateur en conditions réelles',
    demoText:
      "Un exemple de marque blanche avec une marque fictive, pour juger du rendu avant de décider.",
    demoCta: 'Ouvrir la démo',
    whyTitle: 'Ce que ça change pour vous',
    why: [
      "Sur l'assurance de base, la commission est interdite. Ce travail ne vous rapporte rien directement, et il occupe vos collaborateurs chaque automne.",
      "Le comparateur le fait en quelques secondes. Le temps gagné repart dans le conseil qui vous rémunère : complémentaires, prévoyance, et le reste de la relation.",
    ],
    aboutTitle: 'Qui je suis',
    about:
      "Je m'appelle Edgard DJAHOUI, je suis développeur. Je construis, entre autres, des outils pour la santé et la prévoyance en Suisse : primes LAMal, fiscalité, rentes.",
    finalTitle: 'Quinze minutes, sur votre canton',
    finalText:
      "J'ouvre le comparateur sur votre région et je vous montre l'écart de prime réel. Vous décidez ensuite.",
    legal:
      "Outil d'aide à la décision. Les primes de l'assurance de base proviennent des données officielles de l'OFSP. Les primes complémentaires ne sont pas calculées.",
  },
  de: {
  metaTitle: 'LAMal-Prämienvergleich als Whitelabel für Broker | SwissSimple',
  metaDesc:
    'LAMal-Prämien 2027, BAG-Daten, auf den Rappen genau für die Grundversicherung. Als Whitelabel unter Ihrem Namen in vier Wochen geliefert.',
  eyebrow: 'Für Versicherungsbroker',
  title: 'Der LAMal-Prämienvergleich, unter Ihrem Namen',
  sub: 'Prämien 2027, BAG-Daten, auf den Rappen genau für die Grundversicherung. Alle Modelle, alle Franchisen. In vier Wochen geliefert.',
  cta: '15 Minuten vereinbaren',
  ctaAlt: 'Vergleich ansehen',
  note: 'Unverbindlich, 15 Minuten per Video.',
  proofs: [
    { t: 'BAG-Daten', d: 'Offizielle Prämien 2027, jedes Jahr im Oktober aktualisiert.' },
    { t: 'Auf den Rappen genau', d: 'Die Grundversicherung ist öffentlich und genehmigt, also berechenbar.' },
    { t: 'Whitelabel', d: 'Ihr Name, Ihr Logo, Ihre Farbe. Kein SwissSimple sichtbar.' },
  ],
  formatsTitle: 'Zwei Varianten, ein Werkzeug',
  formats: [
    {
      name: 'Link-Version',
      setupLabel: 'Einrichtung',
      setupPrice: '2 000 CHF',
      setupPoints: [
        'Link mit Logo und Farbe Ihres Brokerbüros',
        'In unter vier Wochen geliefert',
      ],
      text: 'Eine Whitelabel-Seite auf Ihren Namen, die Sie Ihren Kunden per E-Mail schicken. Kein Zugriff auf Ihre Website nötig.',
      monthlyLabel: 'Betreuung',
      monthlyPrice: '200 CHF pro Monat',
      monthlyPoints: [
        'Jährliche Prämien-Aktualisierung',
        'Hosting und Support',
      ],
      highlight: false,
    },
    {
      name: 'Integration',
      setupLabel: 'Einrichtung',
      setupPrice: '3 500 CHF',
      setupPoints: [
        'Per iframe, kein Zugriff auf den Code',
        'In unter vier Wochen geliefert',
      ],
      text: 'Der Vergleich direkt in Ihrer Website, mit Ihrer visuellen Identität.',
      monthlyLabel: 'Betreuung',
      monthlyPrice: '300 CHF pro Monat',
      monthlyPoints: [
        'Jährliche Prämien-Aktualisierung',
        'Hosting und Support',
      ],
      highlight: true,
    },
  ],
  switchNote:
    'Sie können mit dem Link starten und später jederzeit zur Integration wechseln: 1 500 CHF Differenz, und 100 CHF mehr pro Monat.',
  demoTitle: 'Den Vergleich in echter Umgebung sehen',
  demoText:
    'Ein Whitelabel-Beispiel mit einer fiktiven Marke, damit Sie das Ergebnis vor der Entscheidung beurteilen können.',
  demoCta: 'Demo öffnen',
  whyTitle: 'Was sich für Sie ändert',
  why: [
    'Auf der Grundversicherung ist die Provision verboten. Diese Arbeit bringt Ihnen direkt nichts, und sie bindet Ihre Mitarbeitenden jeden Herbst.',
    'Der Vergleich erledigt das in Sekunden. Die gewonnene Zeit fliesst in die Beratung, die Ihnen Umsatz bringt: Zusatzversicherungen, Vorsorge, der Rest der Beziehung.',
  ],
  aboutTitle: 'Wer ich bin',
  about:
    'Ich bin Edgard DJAHOUI, Entwickler. Ich baue unter anderem Werkzeuge für Gesundheit und Vorsorge in der Schweiz: LAMal-Prämien, Steuern, Renten.',
  finalTitle: '15 Minuten, für Ihre Region',
  finalText:
    'Ich öffne den Vergleich für Ihre Region und zeige Ihnen die tatsächliche Prämienlücke. Danach entscheiden Sie.',
  legal:
    'Hilfsmittel für die Entscheidung. Die Prämien der Grundversicherung stammen aus den offiziellen BAG-Daten. Zusatzversicherungen werden nicht berechnet.',
},
} as const;

export default function Brokers() {
  const { i18n } = useTranslation();
  const isDe = i18n.language.startsWith('de');
  const c = isDe ? COPY.de : COPY.fr;
  const base = isDe ? '/de' : '';

  return (
    <>
      <Helmet>
        <html lang={isDe ? 'de' : 'fr'} />
        <title>{c.metaTitle}</title>
        <meta name="description" content={c.metaDesc} />
        <link rel="canonical" href={`https://swisssimple.ch${base}/courtiers`} />
        <link rel="alternate" hrefLang="fr" href="https://swisssimple.ch/courtiers" />
        <link rel="alternate" hrefLang="de" href="https://swisssimple.ch/de/courtiers" />
      </Helmet>

      <div className="brk-page">
        <header className="brk-hero">
          <p className="brk-eyebrow">{c.eyebrow}</p>
          <h1 className="brk-title">{c.title}</h1>
          <p className="brk-sub">{c.sub}</p>
          <div className="brk-actions">
            <a className="brk-btn" href={CAL_URL} target="_blank" rel="noopener noreferrer">
              {c.cta}
            </a>
            <Link className="brk-btn brk-btn-ghost" to={`${base}/assurance`}>
              {c.ctaAlt}
            </Link>
          </div>
          <p className="brk-note">{c.note}</p>
        </header>

        <section className="brk-proofs">
          {c.proofs.map((p) => (
            <article key={p.t} className="brk-proof">
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </article>
          ))}
        </section>

        <section className="brk-section">
          <h2 className="brk-h2">{c.formatsTitle}</h2>
          <div className="brk-formats">
            {c.formats.map((f) => (
              <article
                key={f.name}
                className={f.highlight ? 'brk-card brk-card-hi' : 'brk-card'}
              >
                <h3>{f.name}</h3>

                {/* ===== MISE EN PLACE ===== */}
                <div className="brk-price-row">
                  <span className="brk-price-label">{f.setupLabel}</span>
                  <span className="brk-price-value">{f.setupPrice}</span>
                </div>

                <p className="brk-card-text">{f.text}</p>

                <ul className="brk-list">
                  {f.setupPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>

                {/* ===== SÉPARATEUR ===== */}
                <hr className="brk-divider" />

                {/* ===== SUIVI ===== */}
                <div className="brk-price-row brk-price-row--monthly">
                  <span className="brk-price-label">{f.monthlyLabel}</span>
                  <span className="brk-price-value brk-price-value--monthly">
                    {f.monthlyPrice}
                  </span>
                </div>

                <ul className="brk-list brk-list--monthly">
                  {f.monthlyPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="brk-switch">{c.switchNote}</p>
        </section>

        <section className="brk-section brk-demo">
          <h2 className="brk-h2">{c.demoTitle}</h2>
          <p className="brk-p">{c.demoText}</p>
          <a
            className="brk-btn"
            href={`${base}/c/demo`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.demoCta}
          </a>
        </section>

        <section className="brk-section">
          <h2 className="brk-h2">{c.whyTitle}</h2>
          {c.why.map((p) => (
            <p key={p} className="brk-p">
              {p}
            </p>
          ))}
        </section>

        <section className="brk-section">
          <h2 className="brk-h2">{c.aboutTitle}</h2>
          <p className="brk-p">{c.about}</p>
        </section>

        <section className="brk-final">
          <h2 className="brk-h2">{c.finalTitle}</h2>
          <p className="brk-p">{c.finalText}</p>
          <a className="brk-btn" href={CAL_URL} target="_blank" rel="noopener noreferrer">
            {c.cta}
          </a>
        </section>

        <p className="brk-legal">{c.legal}</p>
      </div>
    </>
  );
}