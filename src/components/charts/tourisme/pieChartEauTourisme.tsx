'use client';

import { eauPreleveeTourismePieChartLegend } from '@/components/maps/legends/datavizLegends';
import { Body } from '@/design-system/base/Textes';
import couleurs from '@/design-system/couleurs';
import { Round } from '@/lib/utils/reusableFunctions/round';
import { PieTooltipProps } from '@nivo/pie';
import styles from '../charts.module.scss';
import NivoPieChart from '../NivoPieChart';

export type PartEauTourisme = {
  id: string;
  label: string;
  value: number;
  count: number;
  detail?: { categorie: string; volume: number }[];
};

export const PieChartEauTourisme = ({ graphData }: { graphData: PartEauTourisme[] }) => {
  const Tooltip = ({ datum }: PieTooltipProps<{ id: string; label: string; value: number }>) => {
    const part = graphData.find((p) => p.id === datum.id);
    return (
      <div className={styles.tooltipEvolutionWrapper}>
        <div className={styles.itemWrapper}>
          <div className={styles.titre}>
            <div className={styles.colorSquare} style={{ background: datum.color }} />
            <Body size="sm">
              {datum.label} :{' '}
              <b>{part ? Round(part.count, 1) : null} millions de m³</b> (
              {Round(datum.value, 1)} %)
            </Body>
          </div>
        </div>
        {part?.detail ? (
          <div
            style={{
              margin: '0.5rem 0 0 0.45rem',
              paddingLeft: '1rem',
              borderLeft: `2px solid ${datum.color}`
            }}
          >
            <Body size="sm" color="var(--gris-dark)">
              dont :
            </Body>
            {part.detail.map((sousPart) => (
              <Body key={sousPart.categorie} size="sm" color="var(--gris-dark)">
                {sousPart.categorie} : {Round(sousPart.volume, 1)} millions de m³
              </Body>
            ))}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <NivoPieChart
      graphData={graphData}
      colors={(part) =>
        eauPreleveeTourismePieChartLegend.find((legende) => legende.value === part.label)?.color ??
        couleurs.gris.medium
      }
      tooltip={Tooltip}
      unit="Mm³"
      arrondi={1}
      arcLinkLabelsSkipAngle={0}
      libelleSurUneLigne
    />
  );
};
