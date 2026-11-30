import { TABLEAU_PUBLIC } from '@/components/statistiques/configuration';
import { Grille } from '@/components/statistiques/Grille';
import { Body, H1 } from '@/design-system/base/Textes';
import { NewContainer } from '@/design-system/layout';
import { lireTableau } from '@/lib/queries/metabase/resultats';
import { type Metadata } from 'next';
import { IndicateurExclusion } from './indicateurExclusion';
import { sharedMetadata } from '../shared-metadata';

const title = 'Statistiques';
const url = '/statistiques';

export const metadata: Metadata = {
  ...sharedMetadata,
  title,
  openGraph: {
    ...sharedMetadata.openGraph,
    title,
    url
  },
  alternates: {
    canonical: url
  }
};

export const dynamic = 'force-dynamic';

const Page = async () => {
  const initiaux = await lireTableau(TABLEAU_PUBLIC.id).catch((erreur: unknown) => {
    console.error('[metabase] lecture des résultats :', erreur);
    return null;
  });

  return (
    <NewContainer size="xl">
      <H1>Statistiques</H1>
      <Body>Cette page présente les statistiques d’utilisation du service TACCT.</Body>
      <IndicateurExclusion />
      <Grille blocs={TABLEAU_PUBLIC.blocs} initiaux={initiaux ?? {}} />
    </NewContainer>
  );
};

export default Page;
