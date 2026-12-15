import { estCheminIframe, resoudreLienInterne, retirerPrefixeIframe } from '@/lib/utils/iframe';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

export const useLienInterne = () => {
  const pathname = usePathname() ?? '';
  const dansIframe = estCheminIframe(pathname);
  const cheminCourant = retirerPrefixeIframe(pathname);
  return useMemo(
    () => ({
      dansIframe,
      cheminCourant,
      resoudre: (lien: string) => resoudreLienInterne(lien, dansIframe),
      prefixer: (lien: string) => resoudreLienInterne(lien, dansIframe).href
    }),
    [dansIframe, cheminCourant]
  );
};
