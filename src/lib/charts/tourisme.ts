import {
  SecheressesPasseesModel,
  StationsSkiModel,
  TableCommuneModel
} from '@/lib/postgres/models';
import { listeArrondissements } from '@/lib/territoireData/arrondissements';
import { ORDRE_GRAVITE, TypeRestrictions } from './gestionRisques';

type PeriodeRestriction = {
  AEP: TypeRestrictions;
  SOU: TypeRestrictions;
  SUP: TypeRestrictions;
  start_date: string;
  end_date: string;
};

export const ANNEES_RESTRICTIONS = [2020, 2021, 2022, 2023, 2024, 2025];

// 0 = aucune restriction, 1 = vigilance, 2 = alerte, 3 = alerte renforcée, 4 = crise
export type NiveauRestriction = 0 | 1 | 2 | 3 | 4;

const UN_JOUR = 86400000;

const niveauDe = (gravite: TypeRestrictions): NiveauRestriction =>
  gravite ? ((ORDRE_GRAVITE.indexOf(gravite) + 1) as NiveauRestriction) : 0;

const lirePeriodes = (secheresse: SecheressesPasseesModel): PeriodeRestriction[] =>
  secheresse.restrictions
    ? (JSON.parse(
      secheresse.restrictions.replace(/None/g, 'null').replace(/'/g, '"')
    ) as PeriodeRestriction[])
    : [];

type ColonneEquipement = 'nombre_campings' | 'nombre_hotels' | 'nombre_golfs';

const COLONNES_EQUIPEMENTS: ColonneEquipement[] = [
  'nombre_campings',
  'nombre_hotels',
  'nombre_golfs'
];

export const communesTouristiques = (
  tableCommune: TableCommuneModel[],
  stationsSki: StationsSkiModel[]
) =>
  new Set([
    ...tableCommune
      .filter((c) => COLONNES_EQUIPEMENTS.some((colonne) => (c[colonne] ?? 0) > 0))
      .map((c) => c.code_geographique),
    ...stationsSki.filter((c) => c.stations.length > 0).map((c) => c.code_geographique)
  ]);

// Arrondissements exclus : la commune de Paris, Lyon ou Marseille porte déjà leur somme
const compterEquipement = (tableCommune: TableCommuneModel[], colonne: ColonneEquipement) => {
  const communes = tableCommune.filter(
    (c) => !listeArrondissements.includes(c.code_geographique) && (c[colonne] ?? 0) > 0
  );
  return {
    nombre: communes.reduce((acc, c) => acc + (c[colonne] ?? 0), 0),
    communes: communes.length
  };
};

export const activitesPresentes = (
  tableCommune: TableCommuneModel[],
  stationsSki: StationsSkiModel[]
) => {
  const communesAvecStation = stationsSki.filter((c) => c.stations.length > 0);
  return {
    campings: compterEquipement(tableCommune, 'nombre_campings'),
    hotels: compterEquipement(tableCommune, 'nombre_hotels'),
    golfs: compterEquipement(tableCommune, 'nombre_golfs'),
    stations: {
      nombre: new Set(communesAvecStation.flatMap((c) => c.stations.map((s) => s.id))).size,
      communes: communesAvecStation.length
    }
  };
};

// Niveau le plus élevé de chaque jour (clé AAAA-MM-JJ) parmi les communes retenues
export const niveauxParJour = (
  secheresses: SecheressesPasseesModel[],
  communes: Set<string>
) => {
  const niveaux = new Map<string, NiveauRestriction>();
  secheresses
    .filter((s) => communes.has(s.code_geographique))
    .flatMap(lirePeriodes)
    .forEach(({ AEP, SOU, SUP, start_date, end_date }) => {
      const niveau = Math.max(niveauDe(AEP), niveauDe(SOU), niveauDe(SUP)) as NiveauRestriction;
      if (niveau === 0) return;
      const fin = Date.parse(end_date.slice(0, 10));
      for (let t = Date.parse(start_date.slice(0, 10)); t <= fin; t += UN_JOUR) {
        const cle = new Date(t).toISOString().slice(0, 10);
        if (niveau > (niveaux.get(cle) ?? 0)) niveaux.set(cle, niveau);
      }
    });
  return niveaux;
};

// 52 semaines : la dernière inclut les jours restants jusqu'au 31 décembre
export const niveauxParSemaine = (
  niveaux: Map<string, NiveauRestriction>,
  annee: number
) => {
  const debut = Date.UTC(annee, 0, 1);
  const fin = Date.UTC(annee, 11, 31);
  return Array.from({ length: 52 }, (_, semaine) => {
    const premierJour = debut + semaine * 7 * UN_JOUR;
    const dernierJour = semaine === 51 ? fin : premierJour + 6 * UN_JOUR;
    let niveau: NiveauRestriction = 0;
    for (let t = premierJour; t <= dernierJour; t += UN_JOUR) {
      const n = niveaux.get(new Date(t).toISOString().slice(0, 10)) ?? 0;
      if (n > niveau) niveau = n;
    }
    return { debut: new Date(premierJour), niveau };
  });
};

// Jours en alerte renforcée ou en crise du 1er juin au 30 septembre
export const joursFortsEte = (niveaux: Map<string, NiveauRestriction>, annee: number) => {
  let jours = 0;
  for (let t = Date.UTC(annee, 5, 1); t <= Date.UTC(annee, 8, 30); t += UN_JOUR) {
    if ((niveaux.get(new Date(t).toISOString().slice(0, 10)) ?? 0) >= 3) jours++;
  }
  return jours;
};

// Mesures par niveau (vigilance, alerte, alerte renforcée, crise)
// Guide de mise en œuvre des mesures de restriction des usages de l'eau en période de sécheresse, 2026, p. 19-20
export const MESURES_GOLFS = [
  'Sensibilisation au bon usage de l’eau',
  'Interdit de 8 h à 20 h ; volumes réduits de 15 à 30 %',
  'Interdit, sauf greens et départs ; volumes réduits d’au moins 60 %',
  'Interdit, sauf greens (au plus 350 m³ par semaine pour 9 trous, de 20 h à 8 h) ; volumes réduits d’au moins 80 %'
];

export const MESURES_PISCINES_COLLECTIVES = [
  'Aucune mesure',
  'Remplissage autorisé',
  'Remplissage interdit, sauf remise à niveau, premier remplissage ou raison sanitaire',
  'Remplissage interdit, sauf remise à niveau ou demande de l’ARS'
];

// Seuls les arrêtés-cadres sécheresse de la Savoie, de la Haute-Savoie et de l'Isère prévoient des mesures pour la neige de culture
export const MESURES_NEIGE: Record<
  string,
  { precision: string; source: string; lien: string; mesures: string[] }
> = {
  '73': {
    precision: 'hors eau déstockée d’une retenue collinaire',
    source: 'Arrêté-cadre sécheresse de la Savoie, 2023, p. 29',
    lien: 'https://regleau.s3.gra.perf.cloud.ovh.net//arrete-cadre/30155/20230607_APC73_sech_signe.pdf',
    mesures: [
      'Sensibilisation au bon usage de l’eau',
      'Production (novembre à mars) : débits réduits de 15 %. Remplissage des retenues : réduit de 50 % de mi-juin à mi-septembre, de 25 % de mi-septembre à fin octobre',
      'Production (novembre à mars) : débits réduits de 25 %. Remplissage des retenues : interdit de mi-juin à mi-septembre, réduit de 25 % de mi-septembre à fin octobre',
      'Production (novembre à mars) : débits réduits de 50 %. Remplissage des retenues : interdit de mi-juin à mi-septembre, réduit de 25 % de mi-septembre à fin octobre'
    ]
  },
  '74': {
    precision: 'hors eau déstockée d’une retenue',
    source: 'Arrêté-cadre sécheresse de la Haute-Savoie, 2024, guide de lecture, p. 22',
    lien: 'https://regleau.s3.gra.perf.cloud.ovh.net/arrete-restriction/38530/c33c1b66-42ac-48dc-a95b-026d5aa45a0b/secheresse-guide-lecture-juin2024.pdf',
    mesures: [
      'Sensibilisation au bon usage de l’eau',
      'Production : volumes ou débits réduits de 25 %. Remplissage des retenues : interdit du 15 juin au 31 octobre, réduit de 25 % le reste de l’année',
      'Production : volumes ou débits réduits de 50 %. Remplissage des retenues : interdit du 15 juin au 31 octobre, réduit de 50 % le reste de l’année',
      'Production et remplissage des retenues interdits'
    ]
  },
  '38': {
    precision: 'hors enneigeurs alimentés exclusivement par une retenue collinaire',
    source: 'Arrêté-cadre sécheresse de l’Isère, 2023, p. 23',
    lien: 'https://regleau.s3.gra.perf.cloud.ovh.net//arrete-cadre/30387/AP_N%C2%B038_38-2023-07-10-00009.pdf',
    mesures: [
      'Sensibilisation au bon usage de l’eau',
      'Remplissage des retenues : réduit de 25 % avec compteurs, sinon interdit de 6 h à 22 h. Enneigeurs prélevant en direct : interdits de 6 h à 22 h',
      'Remplissage des retenues : réduit de 50 % avec compteurs, sinon interdit. Enneigeurs prélevant en direct : interdits de 4 h à minuit avec compteurs, sinon interdits',
      'Remplissage des retenues et enneigeurs prélevant en direct interdits'
    ]
  }
};

export const anneeLaPlusTouchee = (niveaux: Map<string, NiveauRestriction>) =>
  ANNEES_RESTRICTIONS.reduce((meilleure, annee) =>
    joursFortsEte(niveaux, annee) > joursFortsEte(niveaux, meilleure) ? annee : meilleure
  , ANNEES_RESTRICTIONS[ANNEES_RESTRICTIONS.length - 1]);
