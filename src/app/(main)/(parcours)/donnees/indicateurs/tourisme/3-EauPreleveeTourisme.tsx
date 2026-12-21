'use client';

import { MicroCube } from '@/components/charts/MicroDataviz';
import {
  PartEauTourisme,
  PieChartEauTourisme
} from '@/components/charts/tourisme/pieChartEauTourisme';
import { ExportButton } from '@/components/exports/ExportButton';
import { ReadMoreFade } from '@/components/utils/ReadMoreFade';
import { CustomTooltipNouveauParcours } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import { EauPreleveeTourismeText } from '@/lib/staticTexts';
import { EauPreleveeTourismeDynamicText } from '@/lib/textesIndicateurs/tourismeDynamicTexts';
import { eauPreleveeTourismeTooltipText } from '@/lib/tooltipTexts';
import { IndicatorExportTransformations } from '@/lib/utils/export/environmentalDataExport';
import { useSearchParams } from 'next/navigation';
import styles from '../../explorerDonnees.module.scss';
import { SourceExport } from '../SourceExport';

const URL_SYNTHESE_DGE =
  'https://www.entreprises.gouv.fr/files/files/Publications/2024/Etudes/synthese-etude-gestion-eau.pdf';

// Sources des données : DGE, Gestion de l'eau dans le secteur du tourisme – Analyse et synthèse, 2024 (URL_SYNTHESE_DGE)
// Prélèvements d'eau en millions de m³ par an, part touristique de chaque activité, France métropolitaine
// - p. 5 du PDF : « Hôtels 56 millions de m³ », « Résidences de tourisme et VV 31,4 millions de m³ », « Hôtellerie de plein air 24,8 M de m³ », « Autres hébergements 85 millions de m³ »
// - p. 6 : « Restauration 89,8 millions de m³ », « Production de neige 29,1 millions de m³ », « Golf 12,3 millions de m³ », « Sites de loisirs 2,6 millions de m³ », « Sites culturels 0,9 millions de m³ », « Transport fluvial 0,4 millions de m³ »
// - p. 6 : « Prélèvement total du secteur touristique : 335 millions de m3 par an » ; « Non détaillé » = 335 − 332,3 (somme des postes détaillés), non ventilé dans la synthèse
const TOTAL_MILLIONS_M3 = 335;

const HEBERGEMENT_MILLIONS_M3 = [
  { categorie: 'Hôtels', volume: 56 },
  { categorie: 'Résidences de tourisme et villages vacances', volume: 31.4 },
  { categorie: 'Hôtellerie de plein air', volume: 24.8 },
  { categorie: 'Autres hébergements', volume: 85 }
];

// Ordre choisi pour écarter au mieux les libellés des petites parts
const PRELEVEMENTS_MILLIONS_M3 = [
  { categorie: 'Sites de loisirs', volume: 2.6 },
  {
    categorie: 'Hébergement',
    volume: HEBERGEMENT_MILLIONS_M3.reduce((somme, h) => somme + h.volume, 0),
    detail: HEBERGEMENT_MILLIONS_M3
  },
  { categorie: 'Sites culturels', volume: 0.9 },
  { categorie: 'Production de neige', volume: 29.1 },
  { categorie: 'Golf', volume: 12.3 },
  { categorie: 'Non détaillé', volume: 2.7 },
  { categorie: 'Restauration', volume: 89.8 },
  { categorie: 'Transport fluvial', volume: 0.4 }
];

const graphData: PartEauTourisme[] = PRELEVEMENTS_MILLIONS_M3.map(
  ({ categorie, volume, detail }) => ({
    id: categorie,
    label: categorie,
    value: (100 * volume) / TOTAL_MILLIONS_M3,
    count: volume,
    detail
  })
);

const exportData = IndicatorExportTransformations.tourisme.EauPreleveeTourisme(
  PRELEVEMENTS_MILLIONS_M3,
  TOTAL_MILLIONS_M3
);

export const EauPreleveeTourisme = () => {
  const searchParams = useSearchParams();
  const code = searchParams.get('code')!;
  const libelle = searchParams.get('libelle')!;
  const type = searchParams.get('type')!;
  return (
    <div className={styles.datavizContainer}>
      <div className={styles.dataTextWrapper}>
        <div className={styles.chiffreDynamiqueWrapper}>
          <MicroCube
            valeur={TOTAL_MILLIONS_M3}
            arrondi={0}
            unite="Mm³"
            ariaLabel="335 millions de m³ d'eau prélevés chaque année par le tourisme en France métropolitaine"
          />
          <div className={styles.text}>
            <EauPreleveeTourismeDynamicText />
            <CustomTooltipNouveauParcours
              title={eauPreleveeTourismeTooltipText}
              texte="D'où vient ce chiffre ?"
            />
            <a className="fr-sr-only" href={URL_SYNTHESE_DGE} target="_blank" rel="noopener noreferrer">
              Consulter la synthèse de la DGE sur la gestion de l'eau dans le secteur du tourisme
              (nouvelle fenêtre)
            </a>
          </div>
        </div>
        <ReadMoreFade maxHeight={300}>
          <EauPreleveeTourismeText />
        </ReadMoreFade>
      </div>
      <div
        className={styles.datavizWrapper}
        style={{ borderRadius: '1rem 0 0 1rem', height: 'fit-content' }}
      >
        <Body
          weight="bold"
          style={{
            padding: '1.25rem 1.5rem',
            textAlign: 'center',
            borderBottom: '1px solid var(--gris-medium)'
          }}
        >
          Répartition des prélèvements d’eau du tourisme à l’échelle nationale
        </Body>
        <PieChartEauTourisme graphData={graphData} />
        <SourceExport
          anchor="Eau-prélevée-pour-le-tourisme"
          source="DGE, 2024 (consultée en décembre 2026)"
          condition={true}
          exportComponent={
            <ExportButton
              data={exportData}
              baseName="eau_prelevee_tourisme"
              type={type}
              libelle={libelle}
              code={code}
              sheetName="Eau prélevée pour le tourisme"
            />
          }
        />
      </div>
    </div>
  );
};
