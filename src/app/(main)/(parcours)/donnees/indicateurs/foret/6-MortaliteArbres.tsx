'use client';

import { MicroNumberCircle } from '@/components/charts/MicroDataviz';
import { ExportButton } from '@/components/exports/ExportButton';
import {
  mortaliteArbresClasses,
  mortaliteArbresLegend,
  mortaliteArbresNonSignificatif
} from '@/components/maps/legends/datavizLegends';
import { LegendCompColor } from '@/components/maps/legends/legendComp';
import { MapJson } from '@/components/maps/mapFrance';
import { ReadMoreFade } from '@/components/utils/ReadMoreFade';
import { CustomTooltipNouveauParcours } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import departementsNoms from '@/lib/data/departements.json';
import mortaliteArbres from '@/lib/data/mortalite_arbres.json';
import { MortaliteArbresText } from '@/lib/staticTexts';
import { MortaliteArbresDynamicText, ValeursMortaliteArbres } from '@/lib/textesIndicateurs/foretDynamicTexts';
import { mortaliteArbresTooltipText } from '@/lib/tooltipTexts';
import { IndicatorExportTransformations } from '@/lib/utils/export/environmentalDataExport';
import type * as maplibregl from 'maplibre-gl';
import { useSearchParams } from 'next/navigation';
import { useRef } from 'react';
import styles from '../../explorerDonnees.module.scss';

// Sources de la ligne source :
// « IGN, 2016-2024 » : IGN, Observatoire des forêts françaises, « Les forêts de mon territoire », export CSV complet https://observatoire.foret.gouv.fr/api-obs/mon-territoire/exports/csv (fichier généré le 06/10/2026) — lignes label « Flux », modalite « Mortalité », categorieTerritoire « DEP » ; colonnes moyHaStand (m³/ha/an) et icMoyHaStand (intervalle de confiance à 95 %), périodes « 2005-2013 » et « 2016-2024 » ; copiées dans src/lib/data/mortalite_arbres.json, les valeurs « ns » devenant null
// « 2016-2024 » et mortalité : IGN, Le mémento – inventaire forestier, édition 2026 (résultats des campagnes 2021-2025, publiés le 07/10/2026), p. 34-35, https://www.calameo.com/read/001188582b5922c10bba7 — « La mortalité correspond au volume « bois fort tige » (cf. page 22) des arbres recensables initialement vus vivants et revus morts lors de la seconde observation des placettes d’inventaire (cinq ans après). Le résultat est annualisé. » ; l’IGN n’a pas publié de méthodologie 2026
// Île-de-France : une seule valeur pour 75, 78 et 91 à 95 (code 75 dans l’export), recopiée sur ces sept départements ; IGN, Résultats d’inventaire forestier, méthodologie 2025, p. 20, https://inventaire-forestier.ign.fr/IMG/pdf/methodologie-2025.pdf — « Pour l’Île-de-France, la région administrative est divisée uniquement en deux «départements»: Seine-et-Marne d’une part et tous les autres départements de la région d’autre part (75, 78, 91 à 95), sous l’appelation « Île-de-France Ouest ». »
// « Estimation trop imprécise » (13, 53, 84, 85 et 2B sur 2016-2024) : méthodologie 2025, p. 5 — « Les résultats non significatifs ne sont pas publiés. Ils sont indiqués par l’expression «n.s.» dans les tableaux. »
// « consultée en décembre 2026 » : fichier téléchargé le 07/12/2026
const SOURCE = 'Source : IGN, 2016-2024 (consultée en décembre 2026)';

const valeursMortalite = mortaliteArbres as Record<string, ValeursMortaliteArbres>;

const classesParDepartement = Object.fromEntries(
  Object.entries(valeursMortalite).map(([code, { mortalite_2016_2024: valeur }]) => {
    if (valeur === null) {
      return [code, { couleur: mortaliteArbresNonSignificatif.color, libelle: mortaliteArbresNonSignificatif.value }];
    }
    const classe = mortaliteArbresClasses.findLast(({ min }) => valeur >= min) ?? mortaliteArbresClasses[0];
    return [code, { couleur: classe.color, libelle: `${valeur.toLocaleString('fr-FR')} m³/ha/an` }];
  })
);

export const MortaliteArbres = ({
  coordonneesCommunes
}: {
  coordonneesCommunes: {
    codes: string[];
    bbox: { minLng: number; minLat: number; maxLng: number; maxLat: number };
  } | null;
}) => {
  const searchParams = useSearchParams();
  const code = searchParams.get('code')!;
  const type = searchParams.get('type')!;
  const libelle = searchParams.get('libelle')!;
  const mapRef = useRef<maplibregl.Map | null>(null);
  const mapContainer = useRef<HTMLDivElement>(null);
  const exportData = IndicatorExportTransformations.foret.MortaliteArbres(valeursMortalite);
  const codesCommunes = coordonneesCommunes?.codes ?? [];
  const estOutreMer = (codeCommune: string) => codeCommune.startsWith('97') || codeCommune.startsWith('98');
  const isOutreMer = codesCommunes.length > 0 && codesCommunes.every(estOutreMer);
  const departements = [...new Set(codesCommunes.filter((c) => !estOutreMer(c)).map((c) => c.slice(0, 2)))]
    .filter((dep) => dep in valeursMortalite)
    .map((dep) => ({
      code: dep,
      nom: (departementsNoms as Record<string, string>)[dep],
      mortalite: valeursMortalite[dep].mortalite_2016_2024
    }));
  const valeursConnues = departements.flatMap(({ mortalite }) => (mortalite === null ? [] : [mortalite]));
  const valeurMax = valeursConnues.length > 0 ? Math.max(...valeursConnues) : null;

  return (
    <>
      <div className={styles.datavizDoubleMapContainer}>
        <div className={styles.chiffresWrapper} style={{ borderTop: 'none' }}>
          <div className={styles.chiffreDynamiqueWrapper} style={{ alignItems: 'center' }}>
            {!isOutreMer && valeurMax !== null && (
              <MicroNumberCircle
                valeur={valeurMax}
                arrondi={1}
                unite="m³/ha/an"
                ariaLabel="Volume des arbres morts chaque année par hectare de forêt, dans le département le plus touché de votre territoire"
              />
            )}
            <div className={styles.text}>
              <MortaliteArbresDynamicText departements={departements} isOutreMer={isOutreMer} type={type} />
              <CustomTooltipNouveauParcours
                title={mortaliteArbresTooltipText}
                texte="D'où vient ce chiffre ?"
              />
            </div>
          </div>
          <ReadMoreFade maxHeight={100}>
            <MortaliteArbresText />
          </ReadMoreFade>
        </div>
        <div className={styles.graphiquesWrapper}>
          <div className={styles.carteUnique}>
            <Body size='sm' weight='bold' style={{ textAlign: "center" }}>
              Mortalité des arbres, en m³ par hectare de forêt et par an, par département (2016-2024)
            </Body>
            <MapJson
              ariaLabel="Carte de France représentant la mortalité des arbres, en m³ par hectare de forêt et par an, par département"
              mapRef={mapRef}
              mapContainer={mapContainer}
              classesParDepartement={classesParDepartement}
            />
            <div
              className={styles.legend}
              style={{ width: 'auto', justifyContent: 'center' }}
            >
              <LegendCompColor legends={mortaliteArbresLegend} style={{ gap: "0.5rem 1rem" }} />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.datavizWrapper} style={{ borderRadius: "1rem 0 0 1rem", height: "fit-content" }}>
        <div
          className={styles.sourcesExportWrapper}
          style={{
            borderTop: "1px solid var(--gris-medium)",
            borderRadius: "0 0 0 1rem"
          }}
        >
          <Body size='sm' style={{ color: "var(--gris-dark)" }}>
            {SOURCE}
          </Body>
          <ExportButton
            data={exportData}
            baseName="mortalite_arbres"
            type={type}
            libelle={libelle}
            code={code}
            sheetName="Mortalité des arbres"
            anchor="Mortalité-des-arbres"
          />
        </div>
      </div>
    </>
  );
};
