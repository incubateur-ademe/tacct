'use client';
import ScrollToHash from '@/components/interactions/ScrollToHash';
import { SourcesSection } from '@/components/interactions/scrollToSource';
import { LoaderText } from '@/components/ui/loader';
import { Body, H1, H2, H3 } from '@/design-system/base/Textes';
import { IncendiesForet, TableCommuneModel } from '@/lib/postgres/models';
import { GetIncendiesForet } from '@/lib/queries/databases/gestionRisques';
import { GetTablecommune } from '@/lib/queries/databases/tableCommune';
import { GetCommunesCoordinates } from '@/lib/queries/postgis/cartographie';
import { useSearchParams } from 'next/navigation';
import { useLayoutEffect, useState } from 'react';
import { sommaireThematiques } from '../../../thematiques/constantes/textesThematiques';
import styles from '../../explorerDonnees.module.scss';
import { SurfaceForet } from '../../indicateurs/foret/3-SurfaceForet';
import { FeuxDeForet } from '../../indicateurs/foret/4-FeuxDeForet';

interface Props {
  coordonneesCommunes: {
    codes: string[];
    bbox: { minLng: number; minLat: number; maxLng: number; maxLat: number };
  } | null;
  tableCommune: TableCommuneModel[];
  incendiesForet: IncendiesForet[];
}

export const DonneesForet = (
  {
    coordonneesCommunes,
    tableCommune,
    incendiesForet
  }: Props) => {
  const searchParams = useSearchParams();
  const thematique = searchParams.get('thematique') as 'Forêts';
  const code = searchParams.get('code')!;
  const libelle = searchParams.get('libelle')!;
  const type = searchParams.get('type')!;
  const [data, setData] = useState({
    coordonneesCommunes,
    tableCommune,
    incendiesForet
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFirstRender, setIsFirstRender] = useState(true);
  const ongletsMenu = sommaireThematiques[thematique];

  useLayoutEffect(() => {
    if (isFirstRender) {
      setIsFirstRender(false);
      return;
    }
    setIsLoading(true);
    void (async () => {
      const [newCoordonneesCommunes, newTableCommune, newIncendiesForet] = await Promise.all([
        GetCommunesCoordinates(code, libelle, type),
        GetTablecommune(code, libelle, type),
        GetIncendiesForet(code, libelle, type)
      ]);
      setData({
        coordonneesCommunes: newCoordonneesCommunes,
        tableCommune: newTableCommune,
        incendiesForet: newIncendiesForet
      });
      setIsLoading(false);
    })();
  }, [libelle]);

  return isLoading ? (
    <LoaderText text="Mise à jour des données" />
  ) : (
    <div className={styles.explorerMesDonneesContainer}>
      <ScrollToHash />
      <H1 style={{ color: 'var(--principales-vert)', fontSize: '2rem' }}>
        Ce que la forêt apporte à votre territoire dépend de sa vigueur. À vous
        d'évaluer ce qui la fragilise face au changement climatique.
      </H1>
      {/* Introduction */}
      <section>
        <Body size="lg">
          Ces données vous aideront à poser les bonnes questions,
          le terrain vous donnera les vraies réponses.
        </Body>
        <Body size="lg" style={{ fontStyle: "italic", marginTop: "1rem" }}>
          À noter : Ces données représentent les informations les plus récentes disponibles à l'échelle nationale.
        </Body>
      </section>

      {/* Section Forêt */}
      <section className={styles.sectionType}>
        <H2
          style={{
            color: 'var(--principales-rouge)',
            textTransform: 'uppercase',
            fontSize: '1.75rem',
            margin: '0 0 -1rem 0',
            padding: '2rem 2rem 0',
            fontWeight: 400
          }}
        >
          {ongletsMenu.thematiquesLiees[0].icone}{' '}
          {ongletsMenu.thematiquesLiees[0].thematique}
        </H2>
        {/* Taux de boisement */}
        <div id="Taux-de-boisement" className={styles.indicateurMapWrapper}>
          <div className={styles.h3Titles}>
            <H3 style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}>
              Taux de boisement
            </H3>
          </div>
          <SurfaceForet
            tableCommune={data.tableCommune}
            coordonneesCommunes={data.coordonneesCommunes}
          />
        </div>
      </section>

      {/* Section Gestion des risques */}
      <section className={styles.sectionType}>
        <H2
          style={{
            color: 'var(--principales-rouge)',
            textTransform: 'uppercase',
            fontSize: '1.75rem',
            margin: '0 0 -1rem 0',
            padding: '2rem 2rem 0',
            fontWeight: 400
          }}
        >
          {ongletsMenu.thematiquesLiees[1].icone}{' '}
          {ongletsMenu.thematiquesLiees[1].thematique}
        </H2>

        {/* Feux de forêt */}
        <div id="Feux-de-forêt" className={styles.indicateurWrapper}>
          <div className={styles.h3Titles}>
            <H3
              style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}
            >
              Départs de feux et surfaces brûlées depuis 2006
            </H3>
          </div>
          <FeuxDeForet
            incendiesForet={data.incendiesForet}
            coordonneesCommunes={data.coordonneesCommunes}
          />
        </div>
      </section>

      {/* Sources */}
      <SourcesSection tag="h2" thematique="foret" />
    </div>
  );
};
