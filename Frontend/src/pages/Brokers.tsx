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
    cta: 'Réserver une démonstration',
    ctaAlt: 'Voir un exemple en vrai',
    note: 'Sans engagement, visio de 20 minutes.',
    proofs: [
      { t: 'Données OFSP', d: 'Primes officielles 2027, mises à jour chaque automne.' },
      { t: 'Exact au centime', d: "L'assurance de base est publique et approuvée, donc elle se calcule." },
      { t: 'Marque blanche', d: 'Votre nom, votre logo, votre couleur. Aucun élément SwissSimple visible.' },
    ],
    formatsTitle: 'Une seule offre, un seul tarif',
    offer: {
      name: 'Le comparateur, tout compris',
      text: 'Un seul comparateur, un seul tarif. Vous choisissez le placement : lien à votre nom, iframe dans votre site, ou sous-domaine sur votre domaine. Le prix ne change pas.',
      setupLabel: 'Mise en place',
      setupPrice: '2 000 CHF',
      firstPayment:
        "À la signature : 2 000 CHF de mise en place, plus la licence au prorata des mois restants jusqu'au 31 août.",
      setupPoints: [
        'Votre logo, votre couleur, votre canton',
        'Lien, iframe ou sous-domaine à votre nom',
        'Livré en moins de quatre semaines',
      ],
      licenceLabel: 'Licence annuelle',
      licencePrice: '500 CHF',
      licenceNote: 'Du 1er septembre au 31 août, due au prorata à la signature.',
      licenceExample:
        'Exemple : signature en avril, 2 000 CHF de mise en place et 5 mois de licence, soit 208 CHF. Puis 500 CHF au 1er septembre.',
      billing:
        "Sans engagement au-delà de l'année de service en cours, reconduction tacite, résiliation avec un préavis d'un mois, au plus tard le 31 juillet.",
    },
    licenceTitle: 'Ce que la licence couvre',
    licenceSub: 'Le comparateur est maintenu pour vous, pas par vous.',
    licencePoints: [
      "La mise à jour annuelle des primes, dans les cinq jours ouvrés suivant la publication de l'OFSP",
      "L'hébergement du service de comparaison et de son infrastructure de données",
      'Le support par courriel, réponse sous un jour ouvré',
      "La correction de tout dysfonctionnement, à tout moment de l'année",
    ],
    centralUpdate:
      'La mise à jour est faite une fois, sur mon infrastructure. Votre comparateur est à jour sans que vous ayez à toucher à quoi que ce soit.',
    excluded:
      "Ne sont pas couverts : les nouvelles fonctionnalités, les modifications de votre site, et toute installation sur un serveur que vous administrez. Ces demandes font l'objet d'un devis.",
    demoTitle: 'Voir le comparateur en conditions réelles',
    demoText:
      'Un exemple de marque blanche avec une marque fictive, pour juger du rendu avant de décider.',
    demoCta: 'Voir un exemple en vrai',
    whyTitle: 'Ce que ça change pour vous',
    why: [
      "Sur l'assurance de base, la commission est interdite. Ce travail ne vous rapporte rien directement, et il occupe vos collaborateurs chaque automne.",
      "En rendez-vous, la prime sort en dix secondes à l'écran, au lieu de cinq minutes dans le fichier de l'OFSP. Le client la voit pendant l'appel, et la complémentaire se place dans la même conversation.",
      "Sur votre site, la demande reste chez vous, au lieu de partir chez un intermédiaire qui la revend à des courtiers partenaires.",
    ],
    aboutTitle: 'Qui je suis',
    about:
      "Je m'appelle Edgard DJAHOUI, je suis développeur. Je construis, entre autres, des outils pour la santé et la prévoyance en Suisse : primes LAMal, fiscalité, rentes.",
    faqTitle: "Les questions qu'on me pose",
    faq: [
      {
        q: 'À quoi sert la licence annuelle, concrètement ?',
        a: "À quatre choses. La mise à jour des primes, dès que l'OFSP publie les tarifs de l'année suivante. L'hébergement du service de comparaison, pour qu'il reste en ligne. Le support par courriel : un logo à changer, une question, une correction. Et le dépannage si quelque chose casse. Une page qui n'est pas maintenue finit par afficher des primes fausses, et une prime fausse coûte plus cher que la licence.",
      },
      {
        q: 'Que se passe-t-il si je veux arrêter ?',
        a: "Vous arrêtez à la fin de l'année de service en cours, en me prévenant au plus tard le 31 juillet. La page reste en ligne jusqu'au 31 août, puis elle cesse d'être accessible. Vos clients restent vos clients.",
      },
      {
        q: "Et si je signe en cours d'année ?",
        a: "Vous payez la mise en place, puis la licence au prorata des mois restants jusqu'au 31 août. Si la signature a lieu moins de deux mois avant cette date, la licence démarre directement au 1er septembre suivant.",
      },
      {
        q: 'Quand la mise à jour des primes a-t-elle lieu ?',
        a: "Chaque année, dans les cinq jours ouvrés qui suivent la publication des primes par l'OFSP, fin septembre. Vous n'avez rien à faire : la mise à jour est faite une fois, sur mon infrastructure, et tous les comparateurs en bénéficient le même jour, des semaines avant la période de changement de caisse.",
      },
      {
        q: 'Mes clients voient-ils SwissSimple quelque part ?',
        a: "Non. Votre nom, votre logo, votre couleur, et rien d'autre. La page est aussi exclue des moteurs de recherche.",
      },
      {
        q: "L'outil remplace-t-il mon analyse ?",
        a: "Non, et c'est volontaire. L'assurance de base est publique, donc elle se calcule. Les complémentaires relèvent du droit privé, leurs primes ne sont pas publiées, donc aucun outil ne peut les calculer. Le comparateur fait le travail fastidieux, vous gardez celui qui vous rémunère.",
      },
      {
        q: 'Et si je veux installer le comparateur sur mon propre serveur ?',
        a: "Ce n'est pas couvert par la licence, et je le déconseille : la mise à jour centralisée ne fonctionne que si le calcul reste sur mon infrastructure. Une installation chez vous fait l'objet d'un devis séparé.",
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
    cta: 'Eine Demo buchen',
    ctaAlt: 'Ein Beispiel ansehen',
    note: 'Unverbindlich, 20 Minuten per Video.',
    proofs: [
      { t: 'BAG-Daten', d: 'Offizielle Prämien 2027, jeden Herbst aktualisiert.' },
      { t: 'Auf den Rappen genau', d: 'Die Grundversicherung ist öffentlich und genehmigt, also berechenbar.' },
      { t: 'Whitelabel', d: 'Ihr Name, Ihr Logo, Ihre Farbe. Kein SwissSimple sichtbar.' },
    ],
    formatsTitle: 'Ein Angebot, ein Preis',
    offer: {
      name: 'Der Vergleich, alles inbegriffen',
      text: 'Ein Vergleich, ein Preis. Sie wählen die Platzierung: Link unter Ihrem Namen, iframe in Ihrer Website oder Subdomain auf Ihrer Domain. Der Preis bleibt gleich.',
      setupLabel: 'Einrichtung',
      setupPrice: '2 000 CHF',
      firstPayment:
    'Bei Vertragsabschluss: 2 000 CHF Einrichtung plus die Lizenz anteilig für die verbleibenden Monate bis zum 31. August.',
      setupPoints: [
        'Ihr Logo, Ihre Farbe, Ihr Kanton',
        'Link, iframe oder Subdomain unter Ihrem Namen',
        'In weniger als vier Wochen geliefert',
      ],
      licenceLabel: 'Jahreslizenz',
      licencePrice: '500 CHF',
      licenceNote: 'Vom 1. September bis 31. August, bei Vertragsabschluss anteilig fällig.',
      licenceExample:
        'Beispiel: Unterschrift im April, 2 000 CHF Einrichtung und 5 Monate Lizenz, also 208 CHF. Danach 500 CHF am 1. September.',
      billing:
        'Keine Bindung über das laufende Dienstjahr hinaus, stillschweigende Verlängerung, Kündigung mit einer Frist von einem Monat, spätestens am 31. Juli.',
    },
    licenceTitle: 'Was die Lizenz abdeckt',
    licenceSub: 'Der Vergleich wird für Sie gepflegt, nicht von Ihnen.',
    licencePoints: [
      'Die jährliche Aktualisierung der Prämien, innerhalb von fünf Arbeitstagen nach der BAG-Publikation',
      'Das Hosting des Vergleichsdienstes und seiner Dateninfrastruktur',
      'Der Support per E-Mail, Antwort innerhalb eines Arbeitstages',
      'Die Behebung von Störungen, jederzeit im Jahr',
    ],
    centralUpdate:
      'Die Aktualisierung erfolgt einmal, auf meiner Infrastruktur. Ihr Vergleich ist aktuell, ohne dass Sie etwas tun müssen.',
    excluded:
      'Nicht enthalten: neue Funktionen, Änderungen an Ihrer Website und jede Installation auf einem Server, den Sie selbst betreiben. Diese Arbeiten werden separat offeriert.',
    demoTitle: 'Den Vergleich in echter Umgebung sehen',
    demoText:
      'Ein Whitelabel-Beispiel mit einer fiktiven Marke, damit Sie das Ergebnis vor der Entscheidung beurteilen können.',
    demoCta: 'Ein Beispiel ansehen',
    whyTitle: 'Was sich für Sie ändert',
    why: [
      'Auf der Grundversicherung ist die Provision verboten. Diese Arbeit bringt Ihnen direkt nichts, und sie bindet Ihre Mitarbeitenden jeden Herbst.',
      'Im Gespräch erscheint die Prämie in zehn Sekunden auf dem Bildschirm, statt in fünf Minuten in der BAG-Datei. Der Kunde sieht sie während des Anrufs, und die Zusatzversicherung lässt sich im selben Gespräch platzieren.',
      'Auf Ihrer Website bleibt die Anfrage bei Ihnen, statt bei einem Vermittler zu landen, der sie an Partnerbroker weiterverkauft.',
    ],
    aboutTitle: 'Wer ich bin',
    about:
      'Ich bin Edgard DJAHOUI, Entwickler. Ich baue unter anderem Werkzeuge für Gesundheit und Vorsorge in der Schweiz: LAMal-Prämien, Steuern, Renten.',
    faqTitle: 'Die Fragen, die man mir stellt',
    faq: [
      {
        q: 'Wofür ist die Jahreslizenz konkret?',
        a: 'Für vier Dinge. Die Aktualisierung der Prämien, sobald das BAG die Tarife des Folgejahres publiziert. Das Hosting des Vergleichsdienstes, damit er online bleibt. Den Support per E-Mail: ein Logo ändern, eine Frage, eine Korrektur. Und die Behebung von Störungen. Eine Seite ohne Wartung zeigt irgendwann falsche Prämien, und eine falsche Prämie kostet mehr als die Lizenz.',
      },
      {
        q: 'Was passiert, wenn ich aufhören will?',
        a: 'Sie hören am Ende des laufenden Dienstjahres auf, wenn Sie mich bis spätestens 31. Juli informieren. Die Seite bleibt bis zum 31. August online, danach ist sie nicht mehr erreichbar. Ihre Kunden bleiben Ihre Kunden.',
      },
      {
        q: 'Und wenn ich mitten im Jahr unterschreibe?',
        a: 'Sie zahlen die Einrichtung, dann die Lizenz anteilig für die verbleibenden Monate bis zum 31. August. Liegt die Unterschrift weniger als zwei Monate vor diesem Datum, beginnt die Lizenz direkt am 1. September.',
      },
      {
        q: 'Wann findet die Prämien-Aktualisierung statt?',
        a: 'Jedes Jahr, innerhalb von fünf Arbeitstagen nach der Publikation der Prämien durch das BAG, Ende September. Sie müssen nichts tun: Die Aktualisierung erfolgt einmal, auf meiner Infrastruktur, und alle Vergleiche profitieren am selben Tag davon, Wochen vor der Wechselperiode.',
      },
      {
        q: 'Sehen meine Kunden irgendwo SwissSimple?',
        a: 'Nein. Ihr Name, Ihr Logo, Ihre Farbe, sonst nichts. Die Seite ist zudem von den Suchmaschinen ausgeschlossen.',
      },
      {
        q: 'Ersetzt das Werkzeug meine Beratung?',
        a: 'Nein, und das ist Absicht. Die Grundversicherung ist öffentlich, also berechenbar. Zusatzversicherungen sind Privatrecht, ihre Prämien werden nicht publiziert, also kann kein Werkzeug sie berechnen. Der Vergleich erledigt die mühsame Arbeit, Sie behalten die, die Ihnen Umsatz bringt.',
      },
      {
        q: 'Und wenn ich den Vergleich auf meinem eigenen Server installieren will?',
        a: 'Das ist nicht in der Lizenz enthalten, und ich rate davon ab: Die zentrale Aktualisierung funktioniert nur, wenn die Berechnung auf meiner Infrastruktur läuft. Eine Installation bei Ihnen wird separat offeriert.',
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
            <a
              className="brk-btn brk-btn-ghost"
              href={`${base}/c/demo`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.ctaAlt}
            </a>
            <div className="brk-action-stack">
              <a className="brk-btn" href={CAL_URL} target="_blank" rel="noopener noreferrer">
                {c.cta}
              </a>
              <p className="brk-note">{c.note}</p>
            </div>
          </div>
        </header>

        <section className="brk-proofs">
          {c.proofs.map((p) => (
            <article key={p.t} className="brk-proof">
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </article>
          ))}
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
            {c.demoCta}
          </a>
        </section>


        <section className="brk-section">
          <h2 className="brk-h2">{c.formatsTitle}</h2>
          <div className="brk-formats">
            <article className="brk-card brk-card-hi">
              <h3>{c.offer.name}</h3>

              <p className="brk-card-text">{c.offer.text}</p>

              <div className="brk-price-row">
                <span className="brk-price-label">{c.offer.setupLabel}</span>
                <span className="brk-price-value">{c.offer.setupPrice}</span>
              </div>

              <ul className="brk-list">
                {c.offer.setupPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <hr className="brk-divider" />

              <div className="brk-price-row brk-price-row--annual">
                <span className="brk-price-label">{c.offer.licenceLabel}</span>
                <span className="brk-price-value brk-price-value--annual">
                  {c.offer.licencePrice}
                </span>
              </div>

              <p className="brk-small-note">{c.offer.licenceNote}</p>
              <p className="brk-first-payment">{c.offer.firstPayment}</p>
              <p className="brk-example">{c.offer.licenceExample}</p>
              <p className="brk-small-note">{c.offer.billing}</p>
            </article>

            <article className="brk-licence">
              <h3>{c.licenceTitle}</h3>
              <p className="brk-licence-sub">{c.licenceSub}</p>

              <ul className="brk-list">
                {c.licencePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <p className="brk-central-note">{c.centralUpdate}</p>
              <p className="brk-excluded">{c.excluded}</p>
            </article>
          </div>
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