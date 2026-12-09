import type { HauteurMoyenneCanopee } from '@/components/maps/mapCanopee';
import { DefinitionTooltip } from '@/components/utils/Tooltips';
import { Body } from '@/design-system/base/Textes';
import { canopee, deficitFoliaire, grandeRegionEcologique } from '@/lib/definitions';
import { numberWithSpacesRegex } from '@/lib/utils/regex';

{
  /* Forêts */
}

const pourcent = (taux: number) => Math.round(taux * 100);

// Sources du texte :
// « La forêt couvre {taux} % de la surface de {lieu} » : surface_foret_ha / surface_commune_ha (databases_v2.table_commune) ; au-dessus de la commune, somme des surfaces de forêt rapportée à la somme des surfaces des communes (arrondissements exclus), calculé dans src/app/(main)/(parcours)/donnees/indicateurs/foret/3-SurfaceForet.tsx
// « soit {ha} ha » : somme de surface_foret_ha sur les communes du territoire
// « Selon les communes, ce taux va de {min} % à {max} % » : minimum et maximum du taux de boisement des communes du territoire (plafonné à 100 %), 3-SurfaceForet.tsx
// « moins de 1 % » : taux arrondi à 0 % alors que de la forêt est recensée
// « Aucune forêt n’est recensée » : surface_foret_ha nulle (135 communes de métropole, canopee.ipynb, cellule 32) ; formule de HauteurCanopeeDynamicText
// « Cette donnée n’est disponible que pour la France métropolitaine » : IGN, Masque Forêt v1 – Descriptif de contenu et de livraison, septembre 2025, § 1.2.4, p. 4, https://data.geopf.fr/annexes/ressources/documentation/DC_DL_Masque_Foret_v1.pdf — « Les départements et régions d’outre-mer (DROM) ne sont en revanche pas couverts » ; formule de HauteurCanopeeDynamicText
// « Il n’y a pas de données référencées […] » : formule standard du site
export const SurfaceForetDynamicText = ({
  taux,
  surfaceForet,
  ecart,
  isOutreMer,
  type
}: {
  taux: number | null;
  surfaceForet: number | null;
  ecart: { min: number; max: number } | null;
  isOutreMer: boolean;
  type: string;
}) => {
  const style = { color: 'var(--gris-dark)' };
  if (isOutreMer) {
    return (
      <Body weight="bold" style={style}>
        Cette donnée n’est disponible que pour la France métropolitaine.
      </Body>
    );
  }
  if (taux === null || surfaceForet === null) {
    return (
      <Body weight="bold" style={style}>
        Il n’y a pas de données référencées sur le territoire que vous avez
        sélectionné
      </Body>
    );
  }
  const lieu =
    type === 'commune' ? 'votre commune' : type === 'epci' ? 'votre EPCI' : 'votre territoire';
  if (surfaceForet === 0) {
    return (
      <Body weight="bold" style={style}>
        Aucune forêt n’est recensée sur {lieu}.
      </Body>
    );
  }
  return (
    <Body weight="bold" style={style}>
      La forêt couvre {pourcent(taux) < 1 ? 'moins de 1' : pourcent(taux)}
      &nbsp;% de la surface de {lieu}, soit{' '}
      {surfaceForet < 1 ? (
        'moins d’un hectare'
      ) : (
        <>{numberWithSpacesRegex(Math.round(surfaceForet))}&nbsp;ha</>
      )}
      .
      {ecart && pourcent(ecart.min) !== pourcent(ecart.max) && (
        <>
          {' '}Selon les communes, ce taux va de {pourcent(ecart.min)}&nbsp;% à{' '}
          {pourcent(ecart.max)}&nbsp;%.
        </>
      )}
    </Body>
  );
};

// Sources du texte :
// « la canopée mesure en moyenne {hauteur} m de haut » : moyenne des pixels de forêt (valeur > 0) du COG FORMS-T_2024_Forest_COG.tif situés dans le contour du territoire, calculée par hauteurMoyenneDansContour dans src/components/maps/mapCanopee.tsx
// « Aucune forêt n’est recensée » : aucun pixel de forêt du Masque Forêt v1 (IGN) dans le contour du territoire (canopee.ipynb, cellule 23 : hors forêt = 0)
// « Cette donnée n’est disponible que pour la France métropolitaine » : formule de O3AirDynamicText ; FORMS-T et Masque Forêt v1 couvrent la France métropolitaine seulement
// « Il n’y a pas de données référencées […] » : formule standard du site
export const HauteurCanopeeDynamicText = ({
  hauteurMoyenne,
  isOutreMer,
  type
}: {
  hauteurMoyenne: HauteurMoyenneCanopee;
  isOutreMer: boolean;
  type: string;
}) => {
  const style = { color: 'var(--gris-dark)' };
  if (isOutreMer) {
    return (
      <Body weight="bold" style={style}>
        Cette donnée n’est disponible que pour la France métropolitaine.
      </Body>
    );
  }
  if (hauteurMoyenne === 'indisponible') {
    return (
      <Body weight="bold" style={style}>
        Il n’y a pas de données référencées sur le territoire que vous avez
        sélectionné
      </Body>
    );
  }
  const lieu =
    type === 'commune' ? 'votre commune' : type === 'epci' ? 'votre EPCI' : 'votre territoire';
  if (hauteurMoyenne === 'aucune-foret') {
    return (
      <Body weight="bold" style={style}>
        Aucune forêt n’est recensée sur {lieu}.
      </Body>
    );
  }
  return (
    <Body weight="bold" style={style}>
      Dans les forêts de {lieu}, la{' '}
      <DefinitionTooltip title={canopee}>canopée</DefinitionTooltip> mesure en
      moyenne{' '}
      {Math.round(hauteurMoyenne)}&nbsp;m de haut.
    </Body>
  );
};

export type GrecoPrincipale = {
  libelle: string;
  feuillus: number;
  resineux: number;
  part: number;
};

export type ValeursGreco = Record<
  string,
  {
    libelle: string;
    feuillus: number;
    resineux: number;
    evolutionFeuillus: string;
    evolutionResineux: string;
  }
>;

// Sources du texte :
// « La plus grande partie de {lieu} ({part} %) se situe dans la grande région écologique « {libelle} » » : GRECO dont la somme de surfaces_greco_ha (databases_v2.table_commune) est la plus grande parmi les communes du territoire (arrondissements exclus au-dessus de la commune), rapportée à la somme de toutes leurs surfaces_greco_ha ; calcul dans src/app/(main)/(parcours)/donnees/indicateurs/foret/5-DeficitFoliaire.tsx ; surfaces issues du croisement des communes (postgis_v2.communes_drom) avec les contours IGN des GRECO (deficit_foliaire.ipynb)
// « {Lieu} se situe dans la grande région écologique » : part arrondie à 100 %
// « La moitié des feuillus de cette région ont un déficit foliaire de plus de {feuillus} %, et la moitié des résineux, de plus de {resineux} % » (médianes 2020-2025 ; la période n’est pas donnée dans le texte, car elle se lirait comme la durée du déficit, elle figure dans l’infobulle) : propriétés feuillus et resineux de src/lib/data/deficit_foliaire_greco.json, issues du fichier IGD_2.3_Donnees_Deficit_foliaire_mort.xlsx, tableau 2.3.c — « Répartition par GRECO de la médiane du déficit foliaire pour les essences feuillues et résineuses, période 2020-2025 » ; « la moitié de l’effectif des feuillus a plus de 25% de déficit foliaire (et la moitié a moins de 25% de déficit foliaire) »
// « Cette donnée n’est disponible que pour la France métropolitaine » : fichier IGD_2.3, onglet « Infos » — « Elles concernent la France métropolitaine » ; formule de HauteurCanopeeDynamicText
// « Il n’y a pas de données référencées […] » : formule standard du site
// Point de vigilance : seule la GRECO principale est affichée (solution A retenue le 07/12/2026) ; un territoire peut s’étendre sur plusieurs GRECO, et la plus grande part peut être inférieure à 50 % quand il en compte trois ou plus.
export const DeficitFoliaireDynamicText = ({
  greco,
  isOutreMer,
  type
}: {
  greco: GrecoPrincipale | null;
  isOutreMer: boolean;
  type: string;
}) => {
  const style = { color: 'var(--gris-dark)' };
  if (isOutreMer) {
    return (
      <Body weight="bold" style={style}>
        Cette donnée n’est disponible que pour la France métropolitaine.
      </Body>
    );
  }
  if (greco === null) {
    return (
      <Body weight="bold" style={style}>
        Il n’y a pas de données référencées sur le territoire que vous avez
        sélectionné
      </Body>
    );
  }
  const lieu =
    type === 'commune' ? 'votre commune' : type === 'epci' ? 'votre EPCI' : 'votre territoire';
  const part = Math.round(greco.part * 100);
  const region = (
    <>
      la{' '}
      <DefinitionTooltip title={grandeRegionEcologique}>
        grande région écologique
      </DefinitionTooltip>{' '}
      « {greco.libelle} »
    </>
  );
  return (
    <Body weight="bold" style={style}>
      {part >= 100 ? (
        <>
          {lieu.charAt(0).toUpperCase() + lieu.slice(1)} se situe dans {region}.
        </>
      ) : (
        <>
          La plus grande partie de {lieu} ({part}&nbsp;%) se situe dans {region}.
        </>
      )}{' '}
      La moitié des feuillus de cette région ont un{' '}
      <DefinitionTooltip title={deficitFoliaire}>déficit foliaire</DefinitionTooltip>{' '}
      de plus de {greco.feuillus}&nbsp;%, et la moitié des résineux, de plus
      de {greco.resineux}&nbsp;%.
    </Body>
  );
};

export type ValeursMortaliteArbres = {
  mortalite_2005_2013: number | null;
  ic_2005_2013: number | null;
  mortalite_2016_2024: number | null;
  ic_2016_2024: number | null;
};

const MORTALITE_FRANCE = 1.1;
const ILE_DE_FRANCE_OUEST = ['75', '78', '91', '92', '93', '94', '95'];
const LIBELLE_ILE_DE_FRANCE_OUEST = 'Île-de-France hors Seine-et-Marne';

const m3 = (valeur: number) => valeur.toLocaleString('fr-FR', { maximumFractionDigits: 1 });

// Sources du texte :
// « Chaque année, le volume des arbres qui meurent dans les forêts de {lieu} représente en moyenne {valeur} m³ par hectare » : src/lib/data/mortalite_arbres.json, champ mortalite_2016_2024 (m³/ha/an) du département ; départements du territoire déduits des codes Insee des communes (deux premiers caractères, outre-mer exclu), calcul dans src/app/(main)/(parcours)/donnees/indicateurs/foret/6-MortaliteArbres.tsx ; la période 2016-2024 n’est pas dans la phrase, elle figure dans l’infobulle
// « contre 1,1 m³ en France métropolitaine » : IGN, Le mémento – inventaire forestier, édition 2026, p. 34, https://www.calameo.com/read/001188582b5922c10bba7 — « Cela représente en moyenne 1,1 m³/ha/an. »
// « L’IGN ne publie qu’une valeur pour l’ensemble de l’Île-de-France hors Seine-et-Marne » : IGN, Résultats d’inventaire forestier, méthodologie 2025, p. 20, https://inventaire-forestier.ign.fr/IMG/pdf/methodologie-2025.pdf — « Seine-et-Marne d’une part et tous les autres départements de la région d’autre part (75, 78, 91 à 95), sous l’appelation « Île-de-France Ouest » » ; valeur recopiée sur ces sept départements dans mortalite_arbres.json, regroupée ici en une seule ligne
// « l’estimation de l’IGN est trop imprécise pour être publiée » : méthodologie 2025, p. 5 — « Les résultats non significatifs ne sont pas publiés » ; un résultat autre qu’une surface est significatif si son « intervalle de confiance [est] inférieur à 80 % » ; valeur null dans mortalite_arbres.json (13, 53, 84, 85 et 2B)
// Microdataviz (MicroNumberCircle, 6-MortaliteArbres.tsx) : valeur du département le plus touché parmi ceux du territoire, comme pour AmbroisieDynamicText
// « Cette donnée n’est disponible que pour la France métropolitaine. » : méthodologie 2025, p. 4 — « un sondage systématique du territoire de l’Hexagone et de la Corse » ; mémento 2026, p. 10 — l’outre-mer « ne dispose pas encore d’un inventaire forestier permanent » ; formule de HauteurCanopeeDynamicText
// « Il n’y a pas de données référencées […] » : formule standard du site
// Points de vigilance :
// « France métropolitaine » (Hexagone et Corse) comme dans les autres indicateurs forêts ; l’IGN écrit « En France ».
// L’intervalle de confiance n’est pas affiché ; il atteint parfois la moitié de la valeur (Ardennes : 1,7 ± 0,9).
export const MortaliteArbresDynamicText = ({
  departements,
  isOutreMer,
  type
}: {
  departements: { code: string; nom: string; mortalite: number | null }[];
  isOutreMer: boolean;
  type: string;
}) => {
  const style = { color: 'var(--gris-dark)' };
  if (isOutreMer) {
    return (
      <Body weight="bold" style={style}>
        Cette donnée n’est disponible que pour la France métropolitaine.
      </Body>
    );
  }
  const zones = [
    ...new Map(
      departements.map((dep): [string, typeof dep] =>
        ILE_DE_FRANCE_OUEST.includes(dep.code)
          ? ['idf', { ...dep, nom: LIBELLE_ILE_DE_FRANCE_OUEST }]
          : [dep.code, dep]
      )
    ).values()
  ].sort(
    (a, b) =>
      (b.mortalite ?? -1) - (a.mortalite ?? -1) || a.nom.localeCompare(b.nom)
  );
  if (zones.length === 0) {
    return (
      <Body weight="bold" style={style}>
        Il n’y a pas de données référencées sur le territoire que vous avez
        sélectionné
      </Body>
    );
  }
  const lieu =
    type === 'commune' ? 'votre commune' : type === 'epci' ? 'votre EPCI' : 'votre territoire';
  const france = <>contre {m3(MORTALITE_FRANCE)}&nbsp;m³ en France métropolitaine</>;

  if (zones.length > 1) {
    return (
      <Body weight="bold" style={style} htmlTag="div">
        Votre territoire s’étend sur {departements.length} départements. Chaque
        année, le volume des arbres qui meurent dans leurs forêts représente en
        moyenne, par hectare :
        <ul style={{ margin: '0.5rem 0 0.5rem 1.5rem' }}>
          {zones.map(({ code, nom, mortalite }) => (
            <li key={code}>
              {nom} :{' '}
              {mortalite === null
                ? 'estimation trop imprécise pour être publiée'
                : <>{m3(mortalite)}&nbsp;m³</>}
            </li>
          ))}
        </ul>
        En France métropolitaine, il est de {m3(MORTALITE_FRANCE)}&nbsp;m³.
      </Body>
    );
  }

  const { nom, mortalite } = zones[0];
  if (mortalite === null) {
    return (
      <Body weight="bold" style={style}>
        {type === 'departement'
          ? 'Pour votre département'
          : `Pour le département où se situe ${lieu} (${nom})`}
        , l’estimation de l’IGN est trop imprécise pour être publiée. Cela
        concerne les départements 13, 53, 84, 85, 2B.
      </Body>
    );
  }
  if (nom === LIBELLE_ILE_DE_FRANCE_OUEST) {
    return (
      <Body weight="bold" style={style}>
        L’IGN ne publie qu’une valeur pour l’ensemble de l’Île-de-France hors
        Seine-et-Marne. Chaque année, le volume des arbres qui meurent dans ses
        forêts représente en moyenne {m3(mortalite)}&nbsp;m³ par hectare,{' '}
        {france}.
      </Body>
    );
  }
  return (
    <Body weight="bold" style={style}>
      Chaque année, le volume des arbres qui meurent dans les forêts{' '}
      {type === 'departement'
        ? 'de votre département'
        : `du département où se situe ${lieu} (${nom})`}{' '}
      représente en moyenne {m3(mortalite)}&nbsp;m³ par hectare, {france}.
    </Body>
  );
};
