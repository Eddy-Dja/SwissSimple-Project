import type { ReactNode, MouseEvent, CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface LocalizedLinkProps {
  /** Chemin FR, ex. '/radar-fiscal' ou '/radar-fiscal#copilot' */
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  'aria-label'?: string;
  title?: string;
  id?: string;
  style?: CSSProperties;
}

/**
 * Même logique que useLocalizedNavigate, mais rend un vrai <a href>.
 * Différence concrète : clic droit, onglet nouveau, copie du lien,
 * navigation clavier et lecteur d'écran fonctionnent.
 */
export default function LocalizedLink({ to, ...rest }: LocalizedLinkProps) {
  const { i18n } = useTranslation();
  const isDe = i18n.language?.startsWith('de') ?? false;
  const clean = to === '/' ? '' : to.startsWith('/') ? to : `/${to}`;
  const localized = isDe ? `/de${clean}` : clean || '/';

  return <Link to={localized} {...rest} />;
}