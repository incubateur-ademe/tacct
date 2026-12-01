'use client';

import { deficitFoliaireLegend } from '@/components/maps/legends/datavizLegends';
import { LegendCompColor } from '@/components/maps/legends/legendComp';
import { Loader } from '@/components/ui/loader';
import { ReadMoreFade } from '@/components/utils/ReadMoreFade';
import { CustomTooltipNouveauParcours } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import type * as maplibregl from 'maplibre-gl';
import { lazy, Suspense, useRef } from 'react';
import styles from '../../explorerDonnees.module.scss';

const MapDeficitFoliaire = lazy(() =>
  import('@/components/maps/mapDeficitFoliaire').then((m) => ({
    default: m.MapDeficitFoliaire
  }))
);

// Textes provisoires, en attente de rédaction
const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

export const DeficitFoliaire = () => {
  const mapRefFeuillus = useRef<maplibregl.Map | null>(null);
  const mapContainerFeuillus = useRef<HTMLDivElement>(null);
  const mapRefResineux = useRef<maplibregl.Map | null>(null);
  const mapContainerResineux = useRef<HTMLDivElement>(null);

  return (
    <>
      <div className={styles.datavizDoubleMapContainer}>
        <div className={styles.chiffresWrapper} style={{ borderTop: 'none' }}>
          <div className={styles.chiffreDynamiqueWrapper}>
            <Body weight="bold" style={{ color: 'var(--gris-dark)' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore.
            </Body>
          </div>
          <CustomTooltipNouveauParcours
            title={<Body weight="bold" size="sm">{LOREM}</Body>}
            texte="D'où vient ce chiffre ?"
          />
          <ReadMoreFade maxHeight={100}>
            <Body size="sm">{LOREM}</Body>
            <Body size="sm" style={{ marginTop: '1rem' }}>{LOREM}</Body>
          </ReadMoreFade>
        </div>
        <div className={styles.graphiquesWrapper}>
          <Suspense fallback={<Loader />}>
            <div className={styles.doubleMaps}>
              <div className={styles.singleMaps}>
                <Body size="sm" style={{ textAlign: 'center' }}>
                  Feuillus
                </Body>
                <MapDeficitFoliaire
                  essence="feuillus"
                  mapRef={mapRefFeuillus}
                  mapContainer={mapContainerFeuillus}
                  ariaLabel="Carte de France représentant la médiane du déficit foliaire des feuillus, par grande région écologique"
                />
              </div>
              <div className={styles.singleMaps}>
                <Body size="sm" style={{ textAlign: 'center' }}>
                  Résineux
                </Body>
                <MapDeficitFoliaire
                  essence="resineux"
                  mapRef={mapRefResineux}
                  mapContainer={mapContainerResineux}
                  ariaLabel="Carte de France représentant la médiane du déficit foliaire des résineux, par grande région écologique"
                />
              </div>
            </div>
          </Suspense>
          <div className={styles.legend} style={{ width: 'auto', justifyContent: 'center' }}>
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
            Source : Lorem ipsum, 2026 (consultée en décembre 2026)
          </Body>
        </div>
      </div>
    </>
  );
};
