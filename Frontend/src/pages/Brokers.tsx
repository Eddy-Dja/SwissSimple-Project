import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import './Brokers.css';

const CAL_URL = 'https://cal.com/edgard-djahoui/courtiers';

const COPY = {
  fr: {
    metaTitle: 'Comparateur LAMal en marque blanche pour courtiers | SwissSimple',
    metaDesc:
    "Comparateur de primes LAMal 2027, données OFSP, exact au centime sur l'assurance de base. Livré en marque blanche sous votre nom en moins de quatre semaines.",
          eyebrow: 'Pour les courtiers',
    title: 'Le comparateur de primes LAMal, sous votre nom',
    sub: "Primes 2027, données OFSP, exact au centime sur l'assurance de base. Tous les modèles, toutes les franchises. Livré en moins de quatre semaines.",
    cta: 'Prendre 20 minutes',
    ctaAlt: 'Voir un exemple en vrai',
    note: 'Sans engagement, visio de 20 minutes.',
    proofs: [
      { t: 'Données OFSP', d: 'Primes officielles 2027, mises à jour chaque automne.' },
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
          'Lien à votre logo et à votre couleur',
          'La page s\'ouvre sur votre canton',
          'Livrée en moins de quatre semaines',
        ],
        text: 'Une page en marque blanche à votre nom, que vous envoyez à vos clients. Aucun accès à votre site nécessaire.',
        monthlyLabel: 'Abonnement',
        monthlyPrice: '200 CHF par mois',
        monthlyPoints: [
          'Mise à jour annuelle des primes',
          'Hébergement et support par courriel',
          'Dépannage en cas de problème',
        ],
        monthlyNote: 'Sans durée minimale, résiliable à tout moment.',
        highlight: false,
      },
      {
        name: 'Version intégrée',
        setupLabel: 'Mise en place',
        setupPrice: '3 500 CHF',
        setupPoints: [
          'Intégrée par iframe, sans accès au code',
          'La page s\'ouvre sur votre canton',
          'Livrée en moins de quatre semaines',
        ],
        text: 'Le comparateur directement dans votre site, avec votre identité visuelle.',
        monthlyLabel: 'Abonnement',
        monthlyPrice: '300 CHF par mois',
        monthlyPoints: [
          'Mise à jour annuelle des primes',
          'Hébergement et support par courriel',
          'Dépannage en cas de problème',
        ],
        monthlyNote: 'Sans durée minimale, résiliable à tout moment.',
        highlight: true,
      },
    ],
    switchNote:
      "Vous pouvez commencer par le lien et passer ensuite à l'intégration quand vous voulez : 1 500 CHF de différence, et 100 CHF de plus par mois.",
    demoTitle: 'Voir le comparateur en conditions réelles',
    demoText:
      'Un exemple de marque blanche avec une marque fictive, pour juger du rendu avant de décider.',
    demoCta: 'Ouvrir la démo',
    whyTitle: 'Ce que ça change pour vous',
    why: [
      "Sur l'assurance de base, la commission est interdite. Ce travail ne vous rapporte rien directement, et il occupe vos collaborateurs chaque automne.",
      "Le comparateur le fait en quelques secondes. Le temps gagné repart dans le conseil qui vous rémunère : complémentaires, prévoyance, et le reste de la relation.",
    ],
    aboutTitle: 'Qui je suis',
    about:
      "Je m'appelle Edgard DJAHOUI, je suis développeur. Je construis, entre autres, des outils pour la santé et la prévoyance en Suisse : primes LAMal, fiscalité, rentes.",
    faqTitle: 'Les questions qu\'on me pose',
    faq: [
      {
        q: "À quoi sert l'abonnement, concrètement ?",
        a: "À quatre choses. La mise à jour des primes, chaque automne, dès que l'OFSP publie les tarifs de l'année suivante. L'hébergement de la page, pour qu'elle reste en ligne. Le support par courriel : un logo à changer, une question, une correction. Et le dépannage si quelque chose casse. Une page qui n'est pas maintenue finit par afficher des primes fausses, et une prime fausse coûte plus cher que l'abonnement.",
      },
      {
        q: 'Que se passe-t-il si je veux arrêter ?',
        a: "Vous arrêtez quand vous voulez, sans préavis. La page reste en ligne jusqu'à la fin du mois déjà payé, puis elle cesse d'être accessible. Vos clients restent vos clients.",
      },
      {
        q: 'Mes clients voient-ils SwissSimple quelque part ?',
        a: "Non. Votre nom, votre logo, votre couleur, et rien d'autre. La page est aussi exclue des moteurs de recherche.",
      },
      {
        q: "L'outil remplace-t-il mon analyse ?",
        a: "Non, et c'est volontaire. L'assurance de base est publique, donc elle se calcule. Les complémentaires relèvent du droit privé, leurs primes ne sont pas publiées, donc aucun outil ne peut les calculer. Le comparateur fait le travail fastidieux, vous gardez celui qui vous rémunère.",
      },
    ],
    finalTitle: '20 minutes, sur votre canton',
    finalText:
      "J'ouvre le comparateur sur votre région et je vous montre l'écart de prime réel. Vous décidez ensuite.",
    contactLabel: 'Une question avant de réserver ? Écrivez à',
      legal:
      "Outil d'aide à la décision. Les primes de l'assurance de base proviennent des données officielles de l'OFSP. Les primes complémentaires ne sont pas calculées.",
  },
  de: {
    metaTitle: 'LAMal-Prämienvergleich als Whitelabel für Broker | SwissSimple',
    metaDesc:
      'LAMal-Prämien 2027, BAG-Daten, auf den Rappen genau für die Grundversicherung. Als Whitelabel unter Ihrem Namen in weniger als vier Wochen geliefert.',
          eyebrow: 'Für Versicherungsbroker',
    title: 'Der LAMal-Prämienvergleich, unter Ihrem Namen',
    sub: 'Prämien 2027, BAG-Daten, auf den Rappen genau für die Grundversicherung. Alle Modelle, alle Franchisen. In weniger als vier Wochen geliefert.',
    cta: '20 Minuten vereinbaren',
    ctaAlt: 'Ein Beispiel ansehen',
    note: 'Unverbindlich, 20 Minuten per Video.',
    proofs: [
      { t: 'BAG-Daten', d: 'Offizielle Prämien 2027, jeden Herbst aktualisiert.' },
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
          'Die Seite öffnet auf Ihrem Kanton',
          'In weniger als vier Wochen geliefert',
        ],
        text: 'Eine Whitelabel-Seite auf Ihren Namen, die Sie Ihren Kunden per E-Mail schicken. Kein Zugriff auf Ihre Website nötig.',
        monthlyLabel: 'Abonnement',
        monthlyPrice: '200 CHF pro Monat',
        monthlyPoints: [
          'Jährliche Prämien-Aktualisierung',
          'Hosting und Support per E-Mail',
          'Behebung bei Problemen',
        ],
        monthlyNote: 'Ohne Mindestlaufzeit, jederzeit kündbar.',
        highlight: false,
      },
      {
        name: 'Integration',
        setupLabel: 'Einrichtung',
        setupPrice: '3 500 CHF',
        setupPoints: [
          'Per iframe, kein Zugriff auf den Code',
          'Die Seite öffnet auf Ihrem Kanton',
          'In weniger als vier Wochen geliefert',
        ],
        text: 'Der Vergleich direkt in Ihrer Website, mit Ihrer visuellen Identität.',
        monthlyLabel: 'Abonnement',
        monthlyPrice: '300 CHF pro Monat',
        monthlyPoints: [
          'Jährliche Prämien-Aktualisierung',
          'Hosting und Support per E-Mail',
          'Behebung bei Problemen',
        ],
        monthlyNote: 'Ohne Mindestlaufzeit, jederzeit kündbar.',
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
        faqTitle: 'Die Fragen, die man mir stellt',
    faq: [
      {
        q: 'Wofür ist das Abonnement konkret?',
        a: 'Für vier Dinge. Das Prämien-Update, jeden Herbst, sobald das BAG die Tarife des Folgejahres publiziert. Das Hosting der Seite, damit sie online bleibt. Den Support per E-Mail: ein Logo ändern, eine Frage, eine Korrektur. Und die Behebung, wenn etwas nicht funktioniert. Eine Seite ohne Wartung zeigt irgendwann falsche Prämien, und eine falsche Prämie kostet mehr als das Abonnement.',
      },
      {
        q: 'Was passiert, wenn ich aufhören will?',
        a: 'Sie hören jederzeit auf, ohne Kündigungsfrist. Die Seite bleibt bis zum Ende des bezahlten Monats online, danach ist sie nicht mehr erreichbar. Ihre Kunden bleiben Ihre Kunden.',
      },
      {
        q: 'Sehen meine Kunden irgendwo SwissSimple?',
        a: 'Nein. Ihr Name, Ihr Logo, Ihre Farbe, sonst nichts. Die Seite ist zudem von den Suchmaschinen ausgeschlossen.',
      },
      {
        q: 'Ersetzt das Werkzeug meine Beratung?',
        a: 'Nein, und das ist Absicht. Die Grundversicherung ist öffentlich, also berechenbar. Zusatzversicherungen sind Privatrecht, ihre Prämien werden nicht publiziert, also kann kein Werkzeug sie berechnen. Der Vergleich erledigt die mühsame Arbeit, Sie behalten die, die Ihnen Umsatz bringt.',
      },
    ],
    finalTitle: '20 Minuten, für Ihre Region',
    finalText:
      'Ich öffne den Vergleich für Ihre Region und zeige Ihnen die tatsächliche Prämienlücke. Danach entscheiden Sie.',
    contactLabel: 'Eine Frage vor der Buchung? Schreiben Sie an',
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
            <a
              className="brk-btn brk-btn-ghost"
              href={`${base}/c/demo`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.ctaAlt}
            </a>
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

                <hr className="brk-divider" />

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

                <p className="brk-monthly-note">{f.monthlyNote}</p>
              </article>
            ))}
          </div>
          <p className="brk-switch">{c.switchNote}</p>
        </section>

        <section className="brk-section brk-demo">
          <h2 className="brk-h2">{c.demoTitle}</h2>
          <p className="brk-p">{c.demoText}</p>
            <a
              className="brk-btn brk-btn-ghost"
              href={`${base}/c/demo`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.ctaAlt}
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

        <section className="brk-section">
          <h2 className="brk-h2">{c.faqTitle}</h2>
          <dl className="brk-faq">
            {c.faq.map((item) => (
              <div key={item.q} className="brk-faq-item">
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="brk-final">
          <h2 className="brk-h2">{c.finalTitle}</h2>
          <p className="brk-p">{c.finalText}</p>
          <a className="brk-btn" href={CAL_URL} target="_blank" rel="noopener noreferrer">
            {c.cta}
          </a>
          <p className="brk-contact">
            {c.contactLabel}{' '}
            <a href="mailto:contact@swisssimple.ch">contact@swisssimple.ch</a>
          </p>
        </section>

        <p className="brk-legal">{c.legal}</p>
      </div>
    </>
  );
}