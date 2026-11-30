import { TABLEAUX_PRIVES } from '@/components/statistiques/configuration';
import { TableauxDeBord } from '@/components/statistiques/TableauxDeBord';
import { Body, H1 } from '@/design-system/base/Textes';
import { NewContainer } from '@/design-system/layout';
import { auth } from '@/lib/auth/authOptions';
import { lireTableau } from '@/lib/queries/metabase/resultats';
import { redirect } from 'next/navigation';
import DisconnectButton from './DisconnectButton';

const SandboxUserPage = async () => {
  const session = await auth();
  if (!session) {
    redirect('/');
  }
  const initiaux = await lireTableau(TABLEAUX_PRIVES[0].id).catch((erreur: unknown) => {
    console.error('[metabase] lecture des résultats :', erreur);
    return null;
  });
  return (
    <NewContainer size="xl" style={{ padding: "3rem 1rem" }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <DisconnectButton />
      </div>
      <H1 style={{ margin: "1rem 0 1.5rem" }}>Bienvenue dans l'espace privé TACCT</H1>
      <Body>
        <i>
          Cette page présente les statistiques d’utilisation du site TACCT.
        </i>
      </Body>
      <TableauxDeBord tableaux={TABLEAUX_PRIVES} initiaux={initiaux ?? {}} />
    </NewContainer>
  );
}

export default SandboxUserPage;
