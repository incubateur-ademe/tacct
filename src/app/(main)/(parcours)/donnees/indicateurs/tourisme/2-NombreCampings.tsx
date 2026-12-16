'use client';

import DataNotFound from '@/assets/images/no_data_on_territory.svg';
import { MicroNumberCircle } from '@/components/charts/MicroDataviz';
import { ExportButton } from '@/components/exports/ExportButton';
import DataNotFoundForGraph from '@/components/graphDataNotFound';
import {
  nombreCampingsClasses,
  nombreCampingsLegend
} from '@/components/maps/legends/datavizLegends';
import { LegendCompColor } from '@/components/maps/legends/legendComp';
import type { CarteParCommune, PartCommune } from '@/components/maps/mapPartParCommune';
import { Loader } from '@/components/ui/loader';
import { ReadMoreFade } from '@/components/utils/ReadMoreFade';
import { CustomTooltipNouveauParcours } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import { TableCommuneModel } from '@/lib/postgres/models';
import { NombreCampingsText } from '@/lib/staticTexts';
import {
  listeArrondissements,
  sansDoublonArrondissements
} from '@/lib/territoireData/arrondissements';
import { NombreCampingsDynamicText } from '@/lib/textesIndicateurs/tourismeDynamicTexts';
import { nombreCampingsTooltipText } from '@/lib/tooltipTexts';
import { IndicatorExportTransformations } from '@/lib/utils/export/environmentalDataExport';
import { useSearchParams } from 'next/navigation';
import { lazy, Suspense, useMemo } from 'react';
import styles from '../../explorerDonnees.module.scss';
import { aUneValeurParCode } from '../fonctions';

const MapPartParCommune = lazy(() =>
  import('@/components/maps/mapPartParCommune').then((m) => ({
    default: m.MapPartParCommune
  }))
);

const SOURCE = 'Source : INSEE, 2026 (consultée en décembre 2026)';

const formatNombre = (valeur: number) => `${valeur}`;

export const NombreCampings = ({
  tableCommune,
  coordonneesCommunes
}: {
  tableCommune: TableCommuneModel[];
  coordonneesCommunes: {
    codes: string[];
    bbox: { minLng: number; minLat: number; maxLng: number; maxLat: number };
  } | null;
}) => {
  const searchParams = useSearchParams();
  const code = searchParams.get('code')!;
  const type = searchParams.get('type')!;
  const libelle = searchParams.get('libelle')!;

  const territoire = (
    type === 'commune'
      ? tableCommune.filter((c) => c.code_geographique === code)
      : tableCommune.filter((c) => !listeArrondissements.includes(c.code_geographique))
  ).filter((c) => c.nombre_campings !== null);
  const nombreCampings = territoire.length
    ? territoire.reduce((acc, c) => acc + (c.nombre_campings ?? 0), 0)
    : null;
  const communesAvecCamping = territoire.filter((c) => (c.nombre_campings ?? 0) > 0).length;

  const carte = useMemo<CarteParCommune | null>(() => {
    if (!coordonneesCommunes) return null;
    const donnees: PartCommune[] = tableCommune.map((c) => ({
      code: c.code_geographique,
      name: c.libelle_geographique,
      part: c.nombre_campings
    }));
    return {
      communesCodes: sansDoublonArrondissements(
        coordonneesCommunes.codes,
        (c) => c,
        aUneValeurParCode(donnees)
      ),
      donnees,
      bbox: coordonneesCommunes.bbox,
      classes: nombreCampingsClasses,
      titreLegende: 'Nombre de campings de la commune',
      libelleInfobulle: 'Nombre de campings',
      ariaLabel: 'Carte représentant le nombre de campings de chaque commune de votre territoire',
      formatValeur: formatNombre
    };
  }, [coordonneesCommunes, tableCommune]);

  const exportData = IndicatorExportTransformations.tourisme.NombreCampings(territoire);

  return (
    <>
      <div className={styles.datavizMapContainer}>
        <div className={styles.chiffreDynamiqueWrapper}>
          {nombreCampings !== null && (
            <MicroNumberCircle
              valeur={nombreCampings}
              arrondi={0}
              ariaLabel={
                type === 'commune'
                  ? 'Nombre de campings de votre commune'
                  : 'Nombre de campings de votre territoire'
              }
            />
          )}
          <div className={styles.text}>
            <NombreCampingsDynamicText
              nombreCampings={nombreCampings}
              communesAvecCamping={communesAvecCamping}
              nombreCommunes={territoire.length}
              type={type}
            />
            <CustomTooltipNouveauParcours
              title={nombreCampingsTooltipText}
              texte="D'où vient ce chiffre ?"
            />
          </div>
        </div>
        <div className="mt-4 pr-5">
          <ReadMoreFade maxHeight={150}>
            <NombreCampingsText />
          </ReadMoreFade>
        </div>
        <div className={styles.mapWrapper}>
          {carte && nombreCampings !== null ? (
            <Suspense fallback={<Loader />}>
              <MapPartParCommune carte={carte} />
              <div
                className={styles.legend}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center'
                }}
              >
                <Body weight="bold">- {carte.titreLegende} -</Body>
                <LegendCompColor legends={nombreCampingsLegend} />
              </div>
            </Suspense>
          ) : (
            <div className={styles.dataNotFoundForMap}>
              <DataNotFoundForGraph image={DataNotFound} />
            </div>
          )}
        </div>
      </div>
      <div className={styles.sourcesExportMapWrapper}>
        <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
          {SOURCE}
        </Body>
        {exportData.length > 0 && (
          <ExportButton
            data={exportData}
            baseName="nombre_campings"
            type={type}
            libelle={libelle}
            code={code}
            sheetName="Nombre de campings"
            anchor="Nombre-de-campings"
          />
        )}
      </div>
    </>
  );
};
