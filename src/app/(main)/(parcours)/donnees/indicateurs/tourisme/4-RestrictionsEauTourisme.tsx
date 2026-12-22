'use client';

import { MicroNumberCircle } from '@/components/charts/MicroDataviz';
import { FriseRestrictionsTourisme } from '@/components/charts/tourisme/friseRestrictionsTourisme';
import { ReadMoreFade } from '@/components/utils/ReadMoreFade';
import { CustomTooltipNouveauParcours } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import {
  activitesPresentes,
  anneeLaPlusTouchee,
  communesTouristiques,
  joursFortsEte,
  MESURES_NEIGE,
  niveauxParJour,
  niveauxParSemaine
} from '@/lib/charts/tourisme';
import {
  SecheressesPasseesModel,
  StationsSkiModel,
  TableCommuneModel
} from '@/lib/postgres/models';
import { RestrictionsEauTourismeText } from '@/lib/staticTexts';
import { RestrictionsEauTourismeDynamicText } from '@/lib/textesIndicateurs/tourismeDynamicTexts';
import { restrictionsEauTourismeTooltipText } from '@/lib/tooltipTexts';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import styles from '../../explorerDonnees.module.scss';

const SOURCE =
  'Source : Ministère de la transition écologique, 2026 ; INSEE (capacité d’hébergement touristique, base permanente des équipements), 2026 et 2025 ; STRMTG et INRAE, 2026 (consultées en décembre 2026)';

const pluriel = (n: number, singulier: string, plurielTexte: string) =>
  `${n} ${n > 1 ? plurielTexte : singulier}`;

export const RestrictionsEauTourisme = ({
  secheresses,
  tableCommune,
  stationsSki
}: {
  secheresses: SecheressesPasseesModel[];
  tableCommune: TableCommuneModel[];
  stationsSki: StationsSkiModel[];
}) => {
  const searchParams = useSearchParams();
  const type = searchParams.get('type')!;

  const communes = useMemo(
    () => communesTouristiques(tableCommune, stationsSki),
    [tableCommune, stationsSki]
  );
  const niveaux = useMemo(() => niveauxParJour(secheresses, communes), [secheresses, communes]);
  const [annee, setAnnee] = useState(() => anneeLaPlusTouchee(niveaux));
  const semaines = useMemo(() => niveauxParSemaine(niveaux, annee), [niveaux, annee]);
  const joursForts = joursFortsEte(niveaux, annee);

  const activites = activitesPresentes(tableCommune, stationsSki);
  const presents = [
    { ...activites.campings, singulier: 'camping', plurielTexte: 'campings' },
    { ...activites.hotels, singulier: 'hôtel', plurielTexte: 'hôtels' },
    { ...activites.golfs, singulier: 'golf', plurielTexte: 'golfs' },
    { ...activites.stations, singulier: 'station de ski', plurielTexte: 'stations de ski' }
  ]
    .filter((a) => a.nombre > 0)
    .map(
      (a) =>
        `${pluriel(a.nombre, a.singulier, a.plurielTexte)} (${pluriel(a.communes, 'commune', 'communes')})`
    );

  const codesStations = new Set(
    stationsSki.filter((c) => c.stations.length > 0).map((c) => c.code_geographique)
  );
  const departementNeige =
    tableCommune
      .filter((c) => codesStations.has(c.code_geographique))
      .map((c) => c.departement)
      .find((d) => d in MESURES_NEIGE) ?? null;

  return (
    <>
      <div className={styles.datavizMapContainer}>
        <div className={styles.chiffreDynamiqueWrapper}>
          {communes.size > 0 && (
            <MicroNumberCircle
              valeur={joursForts}
              arrondi={0}
              unite={joursForts > 1 ? 'jours' : 'jour'}
              ariaLabel={`Nombre de jours en alerte renforcée ou en crise à l’été ${annee}`}
            />
          )}
          <div className={styles.text}>
            <RestrictionsEauTourismeDynamicText
              joursForts={joursForts}
              annee={annee}
              aDesActivites={communes.size > 0}
              neigeDansLeDepartement={departementNeige !== null}
              type={type}
            />
            <CustomTooltipNouveauParcours
              title={restrictionsEauTourismeTooltipText}
              texte="D'où vient ce chiffre ?"
            />
          </div>
        </div>
        <div className="mt-4 pr-5">
          <ReadMoreFade maxHeight={150}>
            <RestrictionsEauTourismeText />
          </ReadMoreFade>
        </div>
        {communes.size > 0 && (
          <div className={styles.mapWrapper} style={{ paddingBottom: '2rem' }}>
            <FriseRestrictionsTourisme
              semaines={semaines}
              annee={annee}
              setAnnee={setAnnee}
              presents={presents}
              aUneStation={codesStations.size > 0}
              departementNeige={departementNeige}
            />
          </div>
        )}
      </div>
      <div className={styles.sourcesExportMapWrapper}>
        <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
          {SOURCE}
        </Body>
      </div>
    </>
  );
};
