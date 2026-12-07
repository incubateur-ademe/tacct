'use client';
import ScrollToHash from '@/components/interactions/ScrollToHash';
import { SourcesSection } from '@/components/interactions/scrollToSource';
import { LoaderText } from '@/components/ui/loader';
import { Body, H1, H2, H3 } from '@/design-system/base/Textes';
import { IncendiesForet, TableCommuneModel } from '@/lib/postgres/models';
import { GetIncendiesForet } from '@/lib/queries/databases/gestionRisques';
import { GetTablecommune } from '@/lib/queries/databases/tableCommune';
import { GetCommunesContours, GetCommunesCoordinates, GetContoursEpciDeLaCommune } from '@/lib/queries/postgis/cartographie';
import { useSearchParams } from 'next/navigation';
import { useLayoutEffect, useState } from 'react';
import { sommaireThematiques } from '../../../thematiques/constantes/textesThematiques';
import styles from '../../explorerDonnees.module.scss';
import { HauteurCanopee } from '../../indicateurs/foret/1-HauteurCanopee';
import { SurfaceForet } from '../../indicateurs/foret/3-SurfaceForet';
import { FeuxDeForet } from '../../indicateurs/foret/4-FeuxDeForet';
import { DeficitFoliaire } from '../../indicateurs/foret/5-DeficitFoliaire';
import { MortaliteArbres } from '../../indicateurs/foret/6-MortaliteArbres';

interface Props {
  coordonneesCommunes: {
    codes: string[];
    bbox: { minLng: number; minLat: number; maxLng: number; maxLat: number };
  } | null;
  contoursCommunes: { geometry: string } | null;
  contourTerritoire: { geometry: string } | null;
  tableCommune: TableCommuneModel[];
  incendiesForet: IncendiesForet[];
}

export const DonneesForet = (
  {
    coordonneesCommunes,
    contoursCommunes,
    contourTerritoire,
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
    contoursCommunes,
    contourTerritoire,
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
      const [newCoordonneesCommunes, newContourTerritoire, newContoursEpci, newTableCommune, newIncendiesForet] = await Promise.all([
        GetCommunesCoordinates(code, libelle, type),
        GetCommunesContours(code, libelle, type),
        type === 'commune' ? GetContoursEpciDeLaCommune(code) : null,
        GetTablecommune(code, libelle, type),
        GetIncendiesForet(code, libelle, type)
      ]);
      setData({
        coordonneesCommunes: newCoordonneesCommunes,
        contoursCommunes: type === 'commune' ? newContoursEpci : newContourTerritoire,
        contourTerritoire: newContourTerritoire,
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
        <div
          id="Taux-de-boisement"
          className={styles.indicateurMapWrapper}
          style={{ borderBottom: '1px solid var(--gris-medium)' }}
        >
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

        {/* Déficit foliaire */}
        <div
          id="Déficit-foliaire"
          className={styles.indicateurMultipleMapsWrapper}
          style={{ borderBottom: '1px solid var(--gris-medium)' }}
        >
          <div className={styles.h3Titles}>
            <H3
              style={{ color: 'var(--principales-vert)', fontSize: '1.25rem', padding: '0 2rem' }}
            >
              Déficit foliaire
            </H3>
          </div>
          <DeficitFoliaire
            tableCommune={data.tableCommune}
            contourTerritoire={data.contourTerritoire}
          />
        </div>

        {/* Mortalité des arbres */}
        <div
          id="Mortalité-des-arbres"
          className={styles.indicateurMultipleMapsWrapper}
        >
          <div className={styles.h3Titles}>
            <H3
              style={{ color: 'var(--principales-vert)', fontSize: '1.25rem', padding: '0 2rem' }}
            >
              Mortalité des arbres
            </H3>
          </div>
          <MortaliteArbres coordonneesCommunes={data.coordonneesCommunes} />
        </div>
      </section>

      {/* Section Santé */}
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

        {/* Hauteur de la canopée */}
        <div
          id="Hauteur-de-la-canopée"
          className={styles.indicateurMapWrapper}
        >
          <div className={styles.h3Titles}>
            <H3
              style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}
            >
              Hauteur de la canopée
            </H3>
          </div>
          <HauteurCanopee
            coordonneesCommunes={data.coordonneesCommunes}
            contoursCommunes={data.contoursCommunes}
            contourTerritoire={data.contourTerritoire}
          />
        </div>

        {/* Linéaire de haie */}
        {/* <div id="Linéaire-de-haie" className={styles.indicateurMapWrapper}>
          <div className={styles.h3Titles}>
            <H3 style={{ color: "var(--principales-vert)", fontSize: '1.25rem' }}>
              Cartographie du linéaire de haie
            </H3>
          </div>
          <LineaireDeHaie
            coordonneesCommunes={data.coordonneesCommunes}
            contoursCommunes={data.contoursCommunes}
          />
        </div> */}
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
          {ongletsMenu.thematiquesLiees[2].icone}{' '}
          {ongletsMenu.thematiquesLiees[2].thematique}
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
