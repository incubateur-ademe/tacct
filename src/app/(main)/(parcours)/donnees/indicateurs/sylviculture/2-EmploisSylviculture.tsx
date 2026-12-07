'use client';

import { MicroNumberCircle } from '@/components/charts/MicroDataviz';
import { ExportButton } from '@/components/exports/ExportButton';
import { ReadMoreFade } from '@/components/utils/ReadMoreFade';
import { CustomTooltipNouveauParcours } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import { EmploisSylvicultureModel } from '@/lib/postgres/models';
import { EmploisSylvicultureText } from '@/lib/staticTexts';
import { sansDoublonArrondissements } from '@/lib/territoireData/arrondissements';
import { EmploisSylvicultureDynamicText } from '@/lib/textesIndicateurs/sylvicultureDynamicTexts';
import { emploisSylvicultureTooltipText } from '@/lib/tooltipTexts';
import { IndicatorExportTransformations } from '@/lib/utils/export/environmentalDataExport';
import { useSearchParams } from 'next/navigation';
import styles from '../../explorerDonnees.module.scss';
import { sumProperty } from '../fonctions';

const SOURCE = 'Source : INSEE, Flores 2024 (consultée en novembre 2026)';

export const EmploisSylviculture = ({
  emploisSylviculture
}: {
  emploisSylviculture: EmploisSylvicultureModel[];
}) => {
  const searchParams = useSearchParams();
  const code = searchParams.get('code')!;
  const type = searchParams.get('type')!;
  const libelle = searchParams.get('libelle')!;

  const territoire = sansDoublonArrondissements(
    emploisSylviculture,
    (c) => c.code_geographique,
    (codeArrondissement) =>
      emploisSylviculture.some(
        (c) => c.code_geographique === codeArrondissement && c.postes_total !== null
      )
  );
  const donneesReferencees = territoire.some((c) => c.postes_total !== null);
  const postesSylviculture = sumProperty(territoire, 'postes_sylviculture');
  const postesTravailBois = sumProperty(territoire, 'postes_travail_bois');
  const postesTotal = sumProperty(territoire, 'postes_total');
  const postes = donneesReferencees ? postesSylviculture + postesTravailBois : null;
  const part =
    postes !== null && postesTotal > 0 ? (100 * postes) / postesTotal : null;
  const exportData =
    IndicatorExportTransformations.sylviculture.EmploisSylviculture(territoire);

  return (
    <>
      <div className={styles.datavizMapContainer}>
        <div className={styles.chiffreDynamiqueWrapper}>
          {postes !== null && part !== null && (
            <MicroNumberCircle
              valeur={postes}
              arrondi={0}
              unite={postes <= 1 ? 'salarié' : 'salariés'}
              ariaLabel="Postes salariés de la sylviculture, de l’exploitation forestière et du travail du bois"
            />
          )}
          <div className={styles.text}>
            <EmploisSylvicultureDynamicText
              part={part}
              postes={postes}
              type={type}
              sansEpci={territoire.some((c) => c.epci === 'ZZZZZZZZZ')}
            />
            <CustomTooltipNouveauParcours
              title={emploisSylvicultureTooltipText}
              texte="D'où vient ce chiffre ?"
            />
          </div>
        </div>
        <div className="mt-4 pr-5" style={{ paddingBottom: '2rem' }}>
          <ReadMoreFade maxHeight={150}>
            <EmploisSylvicultureText />
          </ReadMoreFade>
        </div>
      </div>
      {exportData.length > 0 && donneesReferencees ? (
        <div className={styles.sourcesExportMapWrapper}>
          <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
            {SOURCE}
          </Body>
          <ExportButton
            data={exportData}
            baseName="emplois_sylviculture"
            type={type}
            libelle={libelle}
            code={code}
            sheetName="Emplois de la sylviculture"
            anchor="Emplois-de-la-sylviculture"
          />
        </div>
      ) : (
        <div
          className={styles.sourcesExportWrapper}
          style={{
            marginLeft: '-2rem',
            borderTop: '1px solid var(--gris-medium)',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 0
          }}
        >
          <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
            {SOURCE}.
          </Body>
          <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
            Export indisponible : données non référencées ou nulles.
          </Body>
        </div>
      )}
    </>
  );
};
