'use client';
import ScrollToHash from '@/components/interactions/ScrollToHash';
import { SourcesSection } from '@/components/interactions/scrollToSource';
import { LoaderText } from '@/components/ui/loader';
import { Body, H1, H2, H3 } from '@/design-system/base/Textes';
import { SecheressesPasseesModel, StationsSkiModel, TableCommuneModel } from '@/lib/postgres/models';
import { GetTablecommune } from '@/lib/queries/databases/tableCommune';
import { GetSecheressesTourisme, GetStationsSki } from '@/lib/queries/databases/tourisme';
import { GetCommunesCoordinates } from '@/lib/queries/postgis/cartographie';
import { useSearchParams } from 'next/navigation';
import { useLayoutEffect, useState } from 'react';
import { AiresAppellationsControlees } from '../../indicateurs/agriculture/5-AiresApellationsControlees';
import { sommaireThematiques } from '../../../thematiques/constantes/textesThematiques';
import styles from '../../explorerDonnees.module.scss';
import { StationsSki } from '../../indicateurs/tourisme/1-StationsSki';
import { NombreCampings } from '../../indicateurs/tourisme/2-NombreCampings';
import { EauPreleveeTourisme } from '../../indicateurs/tourisme/3-EauPreleveeTourisme';
import { RestrictionsEauTourisme } from '../../indicateurs/tourisme/4-RestrictionsEauTourisme';

interface Props {
  coordonneesCommunes: {
    codes: string[];
    bbox: { minLng: number; minLat: number; maxLng: number; maxLat: number };
  } | null;
  stationsSki: StationsSkiModel[];
  tableCommune: TableCommuneModel[];
  secheresses: SecheressesPasseesModel[];
}

export const DonneesTourisme = ({ coordonneesCommunes, stationsSki, tableCommune, secheresses }: Props) => {
  const searchParams = useSearchParams();
  const thematique = searchParams.get('thematique') as 'Tourisme';
  const code = searchParams.get('code')!;
  const libelle = searchParams.get('libelle')!;
  const type = searchParams.get('type')!;
  const [data, setData] = useState({ coordonneesCommunes, stationsSki, tableCommune, secheresses });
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
      const [newCoordonneesCommunes, newStationsSki, newTableCommune, newSecheresses] = await Promise.all([
        GetCommunesCoordinates(code, libelle, type),
        GetStationsSki(code, libelle, type),
        GetTablecommune(code, libelle, type),
        GetSecheressesTourisme(code, libelle, type)
      ]);
      setData({
        coordonneesCommunes: newCoordonneesCommunes,
        stationsSki: newStationsSki,
        tableCommune: newTableCommune,
        secheresses: newSecheresses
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
        TITRE
      </H1>
      {/* Introduction */}
      <section>
        <Body size="lg">
          Ces données vous aideront à poser les bonnes questions,
          le terrain vous donnera les vraies réponses.
        </Body>
        <Body size="lg" style={{ fontStyle: "italic", marginTop: "1rem" }}>
          À noter : Ces données représentent les informations les plus récentes disponibles à l'échelle nationale.
        </Body>
      </section>

      {/* Section Tourisme */}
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

        {/* Stations de ski */}
        {data.stationsSki.length > 0 && (
          <div
            id="Stations-de-ski"
            className={styles.indicateurMapWrapper}
            style={{ borderBottom: '1px solid var(--gris-medium)' }}
          >
            <div className={styles.h3Titles}>
              <H3 style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}>
                Stations de ski
              </H3>
            </div>
            <StationsSki
              stationsSki={data.stationsSki}
              coordonneesCommunes={data.coordonneesCommunes}
            />
          </div>
        )}

        {/* Nombre de campings */}
        <div id="Nombre-de-campings" className={styles.indicateurMapWrapper}>
          <div className={styles.h3Titles}>
            <H3 style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}>
              Nombre de campings
            </H3>
          </div>
          <NombreCampings
            tableCommune={data.tableCommune}
            coordonneesCommunes={data.coordonneesCommunes}
          />
        </div>
      </section>

      {/* Section Agriculture */}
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

        {/* Appellations contrôlées */}
        <div id="Appellations-contrôlées" className={styles.indicateurWrapper}>
          <div className={styles.h3Titles}>
            <H3 style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}>
              Nombre d’appellations contrôlées
            </H3>
          </div>
          <AiresAppellationsControlees
            tableCommune={data.tableCommune}
            thematique="tourisme"
            numeroPremiereSource={data.stationsSki.length > 0 ? 3 : 2}
          />
        </div>
      </section>

      {/* Section Eau */}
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

        {/* Eau prélevée pour le tourisme */}
        <div id="Eau-prélevée-pour-le-tourisme" className={styles.indicateurWrapper}>
          <div className={styles.h3Titles}>
            <H3 style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}>
              Eau prélevée pour le tourisme
            </H3>
          </div>
          <EauPreleveeTourisme />
        </div>

        {/* Restrictions d’eau et activité touristique */}
        <div
          id="Restrictions-d’eau-et-activité-touristique"
          className={styles.indicateurMapWrapper}
          style={{ borderTop: '1px solid var(--gris-medium)' }}
        >
          <div className={styles.h3Titles}>
            <H3 style={{ color: 'var(--principales-vert)', fontSize: '1.25rem' }}>
              Restrictions d’eau et activité touristique
            </H3>
          </div>
          <RestrictionsEauTourisme
            secheresses={data.secheresses}
            tableCommune={data.tableCommune}
            stationsSki={data.stationsSki}
          />
        </div>
      </section>

      {/* Sources */}
      <SourcesSection
        tag="h2"
        thematique="tourisme"
        numeros={data.stationsSki.length > 0 ? [1, 2, 3, 4] : [1, 3, 4]}
      />
    </div>
  );
};
