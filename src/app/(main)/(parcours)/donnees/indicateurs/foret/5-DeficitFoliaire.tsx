'use client';

import { MicroCircleLignes } from '@/components/charts/MicroDataviz';
import { ExportButton } from '@/components/exports/ExportButton';
import { deficitFoliaireLegend } from '@/components/maps/legends/datavizLegends';
import { LegendCompColor } from '@/components/maps/legends/legendComp';
import { Loader } from '@/components/ui/loader';
import { ReadMoreFade } from '@/components/utils/ReadMoreFade';
import { CustomTooltipNouveauParcours } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import { TableCommuneModel } from '@/lib/postgres/models';
import { DeficitFoliaireText } from '@/lib/staticTexts';
import { listeArrondissements } from '@/lib/territoireData/arrondissements';
import { DeficitFoliaireDynamicText, GrecoPrincipale, ValeursGreco } from '@/lib/textesIndicateurs/foretDynamicTexts';
import { deficitFoliaireTooltipText } from '@/lib/tooltipTexts';
import { IndicatorExportTransformations } from '@/lib/utils/export/environmentalDataExport';
import * as turf from '@turf/turf';
import { Skeleton } from 'antd';
import type { Geometry } from 'geojson';
import type * as maplibregl from 'maplibre-gl';
import { useSearchParams } from 'next/navigation';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import styles from '../../explorerDonnees.module.scss';

const MapDeficitFoliaire = lazy(() =>
  import('@/components/maps/mapDeficitFoliaire').then((m) => ({
    default: m.MapDeficitFoliaire
  }))
);

// Sources de la ligne source :
// « DSF, 2020-2025 » : fichier IGD_2.3_Donnees_Deficit_foliaire_mort.xlsx (version du 09/03/2026), https://observatoire.foret.gouv.fr/api-obs/upload/IGD_2.3_Donnees_Deficit_foliaire_mort.xlsx — onglet « Infos » : « Fournisseur des données : MASA (réseau systématique du suivi des dommages forestiers, Département santé des forêts) » ; tableau 2.3.c : « période 2020-2025 »
// « IGN, 2025 » : contours des grandes régions écologiques, couche WFS monterritoire_gpkg_29-07-2025_wfs:forets_de_mon_territoire (https://data.geopf.fr/wfs/ows), utilisés pour la carte et pour rattacher les communes (deficit_foliaire.ipynb)
// « consultée en décembre 2026 » : fichier téléchargé le 01/12/2026
const SOURCE = 'Source : DSF, 2020-2025 ; IGN, 2025 (consultée en décembre 2026)';

const grecoPrincipale = (communes: TableCommuneModel[], valeurs: ValeursGreco): GrecoPrincipale | null => {
  const surfaces = new Map<string, number>();
  for (const { codes_greco, surfaces_greco_ha } of communes) {
    codes_greco?.forEach((codeGreco, i) => {
      surfaces.set(codeGreco, (surfaces.get(codeGreco) ?? 0) + (surfaces_greco_ha?.[i] ?? 0));
    });
  }
  const total = [...surfaces.values()].reduce((acc, s) => acc + s, 0);
  const [codePrincipal, surfacePrincipale] = [...surfaces.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];
  if (!codePrincipal || !total || !valeurs[codePrincipal]) return null;
  const { libelle, feuillus, resineux } = valeurs[codePrincipal];
  return { libelle, feuillus, resineux, part: surfacePrincipale / total };
};

export const DeficitFoliaire = ({
  tableCommune,
  contourTerritoire
}: {
  tableCommune: TableCommuneModel[];
  contourTerritoire: { geometry: string } | null;
}) => {
  const searchParams = useSearchParams();
  const code = searchParams.get('code')!;
  const type = searchParams.get('type')!;
  const libelle = searchParams.get('libelle')!;
  const mapRefFeuillus = useRef<maplibregl.Map | null>(null);
  const mapContainerFeuillus = useRef<HTMLDivElement>(null);
  const mapRefResineux = useRef<maplibregl.Map | null>(null);
  const mapContainerResineux = useRef<HTMLDivElement>(null);
  const [valeursGreco, setValeursGreco] = useState<ValeursGreco | null>(null);

  useEffect(() => {
    void import('@/lib/data/deficit_foliaire_greco.json').then(({ default: geojson }) => {
      setValeursGreco(
        Object.fromEntries(
          geojson.features.map(({ properties }) => [
            properties.code_greco,
            {
              libelle: properties.libelle_greco,
              feuillus: properties.feuillus,
              resineux: properties.resineux,
              evolutionFeuillus: properties.evolution_feuillus,
              evolutionResineux: properties.evolution_resineux
            }
          ])
        )
      );
    });
  }, []);

  const communes =
    type === 'commune'
      ? tableCommune.filter((c) => c.code_geographique === code)
      : tableCommune.filter((c) => !listeArrondissements.includes(c.code_geographique));
  const codesTerritoire = type === 'commune' ? [code] : tableCommune.map((c) => c.code_geographique);
  const isOutreMer = codesTerritoire.length > 0 && codesTerritoire.every((c) => c.startsWith('97'));
  const localisation = useMemo<[number, number] | null>(() => {
    if (!contourTerritoire || isOutreMer) return null;
    const [lng, lat] = turf.pointOnFeature(JSON.parse(contourTerritoire.geometry) as Geometry).geometry.coordinates;
    return [lng, lat];
  }, [contourTerritoire, isOutreMer]);
  const greco = valeursGreco ? grecoPrincipale(communes, valeursGreco) : undefined;
  const exportData = valeursGreco
    ? IndicatorExportTransformations.foret.DeficitFoliaire(communes, valeursGreco)
    : [];

  return (
    <>
      <div className={styles.datavizDoubleMapContainer}>
        <div className={styles.chiffresWrapper} style={{ borderTop: 'none' }}>
          <div className={styles.chiffreDynamiqueWrapper} style={{ flexWrap: 'wrap' }}>
            {greco !== undefined ? (
              <>
                {greco && !isOutreMer && (
                  <MicroCircleLignes
                    lignes={[
                      { libelle: 'Feuillus', pourcentage: greco.feuillus },
                      { libelle: 'Résineux', pourcentage: greco.resineux }
                    ]}
                    ariaLabel={`Déficit foliaire médian dans la grande région écologique ${greco.libelle} : ${greco.feuillus} % pour les feuillus, ${greco.resineux} % pour les résineux`}
                  />
                )}
                <div style={{ flex: '1 1 16rem' }}>
                  <DeficitFoliaireDynamicText greco={greco} isOutreMer={isOutreMer} type={type} />
                </div>
              </>
            ) : (
              <div role="status" aria-label="Chargement du chiffre" style={{ width: '100%' }}>
                <Skeleton active title={false} paragraph={{ rows: 2 }} />
              </div>
            )}
          </div>
          <CustomTooltipNouveauParcours
            title={deficitFoliaireTooltipText}
            texte="D'où vient ce chiffre ?"
          />
          <ReadMoreFade maxHeight={100}>
            <DeficitFoliaireText />
          </ReadMoreFade>
        </div>
        <div className={styles.graphiquesWrapper}>
          <Suspense fallback={<Loader />}>
            <div className={styles.doubleMaps}>
              <div className={styles.singleMaps}>
                <Body weight="bold" style={{ textAlign: 'center' }}>
                  Feuillus
                </Body>
                <MapDeficitFoliaire
                  essence="feuillus"
                  mapRef={mapRefFeuillus}
                  mapContainer={mapContainerFeuillus}
                  localisation={localisation}
                  ariaLabel="Carte de France représentant la médiane du déficit foliaire des feuillus, par grande région écologique"
                />
              </div>
              <div className={styles.singleMaps}>
                <Body weight="bold" style={{ textAlign: 'center' }}>
                  Résineux
                </Body>
                <MapDeficitFoliaire
                  essence="resineux"
                  mapRef={mapRefResineux}
                  mapContainer={mapContainerResineux}
                  localisation={localisation}
                  ariaLabel="Carte de France représentant la médiane du déficit foliaire des résineux, par grande région écologique"
                />
              </div>
            </div>
          </Suspense>
          <div
            className={styles.legend}
            style={{
              width: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center'
            }}
          >
            <Body weight="bold">- Déficit foliaire médian, 2020-2025 -</Body>
            <LegendCompColor legends={deficitFoliaireLegend} style={{ gap: '0.5rem 1rem' }} />
          </div>
        </div>
      </div>
      <div className={styles.datavizWrapper} style={{ borderRadius: '1rem 0 0 1rem', height: 'fit-content' }}>
        <div
          className={styles.sourcesExportWrapper}
          style={{
            borderTop: '1px solid var(--gris-medium)',
            borderRadius: '0 0 0 1rem'
          }}
        >
          <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
            {SOURCE}
          </Body>
          {exportData.length > 0 && (
            <ExportButton
              data={exportData}
              baseName="deficit_foliaire"
              type={type}
              libelle={libelle}
              code={code}
              sheetName="Déficit foliaire"
              anchor="Déficit-foliaire"
            />
          )}
        </div>
      </div>
    </>
  );
};
