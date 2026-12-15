'use client';

import { useLienInterne } from '@/hooks/useLienInterne';
import Link from 'next/link';
import type { ComponentProps } from 'react';

type Props = Omit<ComponentProps<typeof Link>, 'href'> & { href: string };

export const LienInterne = ({ href, target, rel, children, ...props }: Props) => {
  const { resoudre } = useLienInterne();
  const lien = resoudre(href);
  return (
    <Link
      href={lien.href}
      target={lien.nouvelOnglet ? '_blank' : target}
      rel={lien.nouvelOnglet ? 'noopener noreferrer' : rel}
      {...props}
    >
      {children}
      {lien.nouvelOnglet && <span className="fr-sr-only"> - nouvel onglet</span>}
    </Link>
  );
};
