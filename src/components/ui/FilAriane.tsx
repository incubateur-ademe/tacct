'use client';

import { useLienInterne } from '@/hooks/useLienInterne';
import Breadcrumb, { type BreadcrumbProps } from '@codegouvfr/react-dsfr/Breadcrumb';

type LinkProps = BreadcrumbProps['segments'][number]['linkProps'];

export const FilAriane = ({ homeLinkProps, segments, ...props }: BreadcrumbProps) => {
  const { prefixer } = useLienInterne();
  const prefixerLien = (linkProps: LinkProps): LinkProps =>
    typeof linkProps.href === 'string' ? { ...linkProps, href: prefixer(linkProps.href) } : linkProps;

  return (
    <Breadcrumb
      {...props}
      homeLinkProps={homeLinkProps && prefixerLien(homeLinkProps)}
      segments={segments.map((segment) => ({ ...segment, linkProps: prefixerLien(segment.linkProps) }))}
    />
  );
};
