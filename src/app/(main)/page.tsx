'use client';

import Notice from '@codegouvfr/react-dsfr/Notice';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useStyles } from 'tss-react/dsfr';
import { DemarcheBloc } from './(home)/DemarcheBloc';
import { HeroBloc } from './(home)/HeroBloc';
import { PatchEtRessourcesBloc } from './(home)/PatchEtRessourcesBloc';
import { TacctBloc } from './(home)/TacctBloc';
import { TacctoscopeBloc } from './(home)/TacctoscopeBloc';
import { VerbatimBloc } from './(home)/VerbatimBloc';

const NOTICE_KEY = 'notice-foret-sylviculture-fermee';
const NOTICE_START = new Date('2026-12-14');
const NOTICE_END = new Date('2026-12-23T23:59:59');

const Home = () => {
  const { css } = useStyles();
  const [noticeClosed, setNoticeClosed] = useState(true);
  const isWithinNoticePeriod =
    Date.now() >= NOTICE_START.getTime() && Date.now() <= NOTICE_END.getTime();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('dernierTerritoireRecherché');
      setNoticeClosed(localStorage.getItem(NOTICE_KEY) === 'true');
    }
  }, []);

  const handleCloseNotice = () => {
    localStorage.setItem(NOTICE_KEY, 'true');
    setNoticeClosed(true);
  };

  return (
    <div>
      {isWithinNoticePeriod && !noticeClosed && (
        <Notice
          className={css({
            backgroundColor: 'var(--gris-medium)',
            color: 'black'
          })}
          isClosable={true}
          onClose={handleCloseNotice}
          title={
            <>Les thématiques Forêt et Sylviculture sont disponibles&nbsp;!</>
          }
          description={
            <>
              Découvrez le taux de boisement de votre territoire, le nombre
              d’hectares de forêt qui lui appartiennent et la part des emplois
              liés à la filière bois&nbsp;
              <span aria-hidden="true">⇒</span>{' '}
              <Link href="/recherche-territoire">
                je découvre les nouvelles données
              </Link>
            </>
          }
        />
      )}
      <HeroBloc />
      <TacctoscopeBloc />
      <TacctBloc />
      <DemarcheBloc />
      <PatchEtRessourcesBloc />
      <VerbatimBloc />
    </div>
  );
};

export default Home;
