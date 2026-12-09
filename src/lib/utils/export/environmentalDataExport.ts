import departementsNoms from '@/lib/data/departements.json';
import {
  AgeBatiDto,
  GrandAgeDto,
  travailExtDto,
  VegetalisationDto
} from '@/lib/dto';
import {
  AgricultureBio,
  AOT40,
  ArboviroseModel,
  ArreteCatNat,
  ConsommationNAF,
  EmploisSylvicultureModel,
  ExportCoursDeau,
  ForetsCommunalesModel,
  IncendiesForet,
  InconfortThermique,
  InondationsDebordementModel,
  Patch4,
  PrelevementsEauParsed,
  QualiteSitesBaignadeModel,
  RGAdb,
  SecheressesPasseesModel,
  StationsSkiModel,
  SurfacesAgricolesModel,
  TableCommuneModel
} from '@/lib/postgres/models';
import type { ValeursGreco, ValeursMortaliteArbres } from '@/lib/textesIndicateurs/foretDynamicTexts';
import { parsePostgresArray } from '../reusableFunctions/parsePostgresArray';
import { Round } from '../reusableFunctions/round';

const arrondi = <T extends number | null | undefined>(valeur: T): T =>
  (typeof valeur === 'number' ? Math.round(valeur * 100) / 100 : valeur) as T;

const listePolem = (valeurs: string[] | null | undefined) =>
  valeurs?.join(' ; ') ?? null;

export const Patch4Export = ({
  type,
  patch4
}: {
  type: string;
  patch4: Patch4;
}) => {
  if (type === 'epci') {
    return {
      epci: patch4.code_geographique,
      feux_foret: patch4.feux_foret,
      fortes_chaleurs: patch4.fortes_chaleurs,
      fortes_precipitations: patch4.fortes_precipitations,
      secheresse_sols: patch4.secheresse_sols
    };
  } else return patch4;
};

export const IndicatorExportTransformations = {
  agriculture: {
    surfacesIrriguees: (tableCommune: TableCommuneModel[]) =>
      tableCommune.map((commune) => {
        return {
          code_geographique: commune.code_geographique,
          libelle_geographique: commune.libelle_geographique,
          code_epci: commune.epci,
          libelle_epci: commune.libelle_epci,
          code_departement: commune.departement,
          libelle_departement: commune.libelle_departement,
          region: commune.region,
          ept: commune.ept,
          code_pnr: commune.code_pnr,
          libelle_pnr: commune.libelle_pnr,
          libelle_petr: commune.libelle_petr,
          code_polem: listePolem(commune.code_polem),
          libelle_polem: listePolem(commune.libelle_polem),
          'part_surface_irriguee (%)': (() => {
            if (
              !commune.part_irr_sau_2020 ||
              commune.part_irr_sau_2020 === null
            )
              return 'secret statistique';
            return arrondi(Number(commune.part_irr_sau_2020));
          })()
        };
      }),
    projetsAlimentairesTerritoriaux: (tableCommune: TableCommuneModel[]) =>
      tableCommune.map((commune) => {
        return {
          code_geographique: commune.code_geographique,
          libelle_geographique: commune.libelle_geographique,
          code_epci: commune.epci,
          libelle_epci: commune.libelle_epci,
          code_departement: commune.departement,
          libelle_departement: commune.libelle_departement,
          region: commune.region,
          ept: commune.ept,
          code_pnr: commune.code_pnr,
          libelle_pnr: commune.libelle_pnr,
          libelle_petr: commune.libelle_petr,
          code_polem: listePolem(commune.code_polem),
          libelle_polem: listePolem(commune.libelle_polem),
          projets_alimentaires_territoriaux: (Array.isArray(
            commune.projets_alimentaires_territoriaux
          )
            ? commune.projets_alimentaires_territoriaux
            : parsePostgresArray(commune.projets_alimentaires_territoriaux)
          ).join(' ; ')
        };
      }),
    agricultureBio: (agricultureBio: AgricultureBio[]) =>
      agricultureBio.map((bio) => {
        return {
          code_epci: bio.epci,
          libelle_epci: bio.libelle_epci,
          variable: bio.VARIABLE,
          sous_champ: bio.LIBELLE_SOUS_CHAMP,
          nombre_exploitations_2022: bio.nombre_2022,
          surface_2022_ha: arrondi(bio.surface_2022),
          nombre_exploitations_2021: bio.nombre_2021,
          surface_2021_ha: arrondi(bio.surface_2021),
          nombre_exploitations_2020: bio.nombre_2020,
          surface_2020_ha: arrondi(bio.surface_2020),
          nombre_exploitations_2019: bio.nombre_2019,
          surface_2019_ha: arrondi(bio.surface_2019)
        };
      }),
    surfacesAgricoles: (surfacesAgricoles: SurfacesAgricolesModel[]) =>
      surfacesAgricoles.map((el) => {
        const secretStat = (value: number | null) => {
          if (value === null || isNaN(value)) {
            return 'secret statistique';
          } else return value;
        };
        return {
          code_epci: el.epci,
          exploitation_sau: secretStat(el.exploitation_sau),
          exploitation_sau_terres_arables: secretStat(
            el.exploitation_sau_terres_arables
          ),
          exploitation_sau_terres_arables_cereales: secretStat(
            el.exploitation_sau_terres_arables_cereales
          ),
          exploitation_sau_terres_arables_oleagineux: secretStat(
            el.exploitation_sau_terres_arables_oleagineux
          ),
          exploitation_sau_terres_arables_fourrageres: secretStat(
            el.exploitation_sau_terres_arables_fourrageres
          ),
          exploitation_sau_terres_arables_tubercules: secretStat(
            el.exploitation_sau_terres_arables_tubercules
          ),
          exploitation_sau_terres_arables_legumes_melons_fraises: secretStat(
            el.exploitation_sau_terres_arables_legumes_melons_fraises
          ),
          exploitation_sau_terres_arables_fleurs: secretStat(
            el.exploitation_sau_terres_arables_fleurs
          ),
          exploitation_sau_terres_arables_autres: secretStat(
            el.exploitation_sau_terres_arables_autres
          ),
          exploitation_sau_cultures_permanentes: secretStat(
            el.exploitation_sau_cultures_permanentes
          ),
          exploitation_sau_cultures_permanentes_vigne: secretStat(
            el.exploitation_sau_cultures_permanentes_vigne
          ),
          exploitation_sau_cultures_permanentes_fruits: secretStat(
            el.exploitation_sau_cultures_permanentes_fruits
          ),
          exploitation_sau_cultures_permanentes_autres: secretStat(
            el.exploitation_sau_cultures_permanentes_autres
          ),
          exploitation_sau_herbe: secretStat(el.exploitation_sau_herbe),
          exploitation_sau_herbe_prairies_productives: secretStat(
            el.exploitation_sau_herbe_prairies_productives
          ),
          exploitation_sau_herbe_prairies_peu_productives: secretStat(
            el.exploitation_sau_herbe_prairies_peu_productives
          ),
          exploitation_sau_herbe_subventions: secretStat(
            el.exploitation_sau_herbe_subventions
          ),
          exploitation_sau_herbe_bois_patures: secretStat(
            el.exploitation_sau_herbe_bois_patures
          ),
          exploitation_sau_jardins: secretStat(el.exploitation_sau_jardins),
          superficie_sau_ha: secretStat(arrondi(el.superficie_sau)),
          superficie_sau_terres_arables_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables)
          ),
          superficie_sau_terres_arables_cereales_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables_cereales)
          ),
          superficie_sau_terres_arables_oleagineux_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables_oleagineux)
          ),
          superficie_sau_terres_arables_fourrageres_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables_fourrageres)
          ),
          superficie_sau_terres_arables_tubercules_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables_tubercules)
          ),
          superficie_sau_terres_arables_legumes_melons_fraises_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables_legumes_melons_fraises)
          ),
          superficie_sau_terres_arables_fleurs_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables_fleurs)
          ),
          superficie_sau_terres_arables_autres_ha: secretStat(
            arrondi(el.superficie_sau_terres_arables_autres)
          ),
          superficie_sau_cultures_permanentes_ha: secretStat(
            arrondi(el.superficie_sau_cultures_permanentes)
          ),
          superficie_sau_cultures_permanentes_vigne_ha: secretStat(
            arrondi(el.superficie_sau_cultures_permanentes_vigne)
          ),
          superficie_sau_cultures_permanentes_fruits_ha: secretStat(
            arrondi(el.superficie_sau_cultures_permanentes_fruits)
          ),
          superficie_sau_cultures_permanentes_autres_ha: secretStat(
            arrondi(el.superficie_sau_cultures_permanentes_autres)
          ),
          superficie_sau_herbe_ha: secretStat(arrondi(el.superficie_sau_herbe)),
          superficie_sau_herbe_prairies_productives_ha: secretStat(
            arrondi(el.superficie_sau_herbe_prairies_productives)
          ),
          superficie_sau_herbe_prairies_peu_productives_ha: secretStat(
            arrondi(el.superficie_sau_herbe_prairies_peu_productives)
          ),
          superficie_sau_herbe_subventions_ha: secretStat(
            arrondi(el.superficie_sau_herbe_subventions)
          ),
          superficie_sau_herbe_bois_patures_ha: secretStat(
            arrondi(el.superficie_sau_herbe_bois_patures)
          ),
          superficie_sau_jardins_ha: secretStat(arrondi(el.superficie_sau_jardins))
        };
      }),
    chefsExploitationSeniors: (tableCommune: TableCommuneModel[]) =>
      tableCommune.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          region: el.region,
          'Part des chefs d’exploitation de plus de 55 ans (%)': (() => {
            if (Number(el.agriculture_part_over_55) === 0) return 0;
            if (el.otex_12_postes === 'Sans exploitation')
              return 'sans exploitation';
            if (
              !el.agriculture_part_over_55 ||
              isNaN(Number(el.agriculture_part_over_55))
            )
              return 'secret statistique';
            return arrondi(Number(el.agriculture_part_over_55));
          })()
        };
      })
  },
  confortThermique: {
    AgeBati: (ageBati: AgeBatiDto[]) =>
      ageBati.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          nb_residences_principales_total: el.nb_rp_tot,
          nb_residences_principales_pre_19: el.nb_rp_pre_19,
          nb_residences_principales_19_45: el.nb_rp_19_45,
          nb_residences_principales_46_90: el.nb_rp_46_70 + el.nb_rp_71_90,
          nb_residences_principales_91_05: el.nb_rp_91_05,
          nb_residences_principales_post_06: el.nb_rp_post_06
        };
      }),
    GrandAge75: (grandAge: GrandAgeDto[]) =>
      grandAge.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          '1968_population_de_moins_de_4_ans': arrondi(el.under_4_sum_1968),
          '1968_population_de_4_a_75_ans': arrondi(el.to_75_sum_1968),
          '1968_population_de_plus_de_75_ans': arrondi(el.over_75_sum_1968),
          '1975_population_de_moins_de_4_ans': arrondi(el.under_4_sum_1975),
          '1975_population_de_4_a_75_ans': arrondi(el.to_75_sum_1975),
          '1975_population_de_plus_de_75_ans': arrondi(el.over_75_sum_1975),
          '1982_population_de_moins_de_4_ans': arrondi(el.under_4_sum_1982),
          '1982_population_de_4_a_75_ans': arrondi(el.to_75_sum_1982),
          '1982_population_de_plus_de_75_ans': arrondi(el.over_75_sum_1982),
          '1990_population_de_moins_de_4_ans': arrondi(el.under_4_sum_1990),
          '1990_population_de_4_a_75_ans': arrondi(el.to_75_sum_1990),
          '1990_population_de_plus_de_75_ans': arrondi(el.over_75_sum_1990),
          '1999_population_de_moins_de_4_ans': arrondi(el.under_4_sum_1999),
          '1999_population_de_4_a_75_ans': arrondi(el.to_75_sum_1999),
          '1999_population_de_plus_de_75_ans': arrondi(el.over_75_sum_1999),
          '2006_population_de_moins_de_4_ans': arrondi(el.under_4_sum_2006),
          '2006_population_de_4_a_75_ans': arrondi(el.to_75_sum_2006),
          '2006_population_de_plus_de_75_ans': arrondi(el.over_75_sum_2006),
          '2011_population_de_moins_de_4_ans': arrondi(el.under_4_sum_2011),
          '2011_population_de_4_a_75_ans': arrondi(el.to_75_sum_2011),
          '2011_population_de_plus_de_75_ans': arrondi(el.over_75_sum_2011),
          '2016_population_de_moins_de_4_ans': arrondi(el.under_4_sum_2016),
          '2016_population_de_4_a_75_ans': arrondi(el.to_75_sum_2016),
          '2016_population_de_plus_de_75_ans': arrondi(el.over_75_sum_2016),
          '2022_population_de_moins_de_4_ans': arrondi(el.under_4_sum_2022),
          '2022_population_de_4_a_75_ans': arrondi(el.to_75_sum_2022),
          '2022_population_de_plus_de_75_ans': arrondi(el.over_75_sum_2022)
        };
      }),
    travailExt: (travailExt: travailExtDto[]) =>
      travailExt.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          departement: el.departement,
          libelle_departement: el.libelle_departement,
          agriculture: isFinite(Number(Round(el.NA5AZ_sum, 0))) // pour ne pas avoir une erreur à l'ouverture du fichier xlsx
            ? Number(Round(el.NA5AZ_sum, 0))
            : '',
          industries: isFinite(Number(Round(el.NA5BE_sum, 0)))
            ? Number(Round(el.NA5BE_sum, 0))
            : '',
          construction: isFinite(Number(Round(el.NA5FZ_sum, 0)))
            ? Number(Round(el.NA5FZ_sum, 0))
            : '',
          commerces: isFinite(Number(Round(el.NA5GU_sum, 0)))
            ? Number(Round(el.NA5GU_sum, 0))
            : '',
          administration: isFinite(Number(Round(el.NA5OQ_sum, 0)))
            ? Number(Round(el.NA5OQ_sum, 0))
            : ''
        };
      }),
    vegetalisation: (vegetalisation: VegetalisationDto[]) => {
      return vegetalisation.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          surface_artificialisee_ha: arrondi(el.clc_1_artificialise),
          surface_agricole_ha: arrondi(el.clc_2_agricole),
          surface_foret_et_espaces_semi_naturels_ha: arrondi(el.clc_3_foret_semiNaturel),
          surface_zone_humide_ha: arrondi(el.clc_4_humide),
          surface_en_eau_ha: arrondi(el.clc_5_eau)
        };
      });
    }
  },
  ressourcesEau: {
    PrelevementEau: (prelevementEau: PrelevementsEauParsed[]) => {
      return prelevementEau.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          region: el.region,
          sous_champ: el.sous_champ,
          libelle_sous_champ: el.libelle_sous_champ,
          prelevement_2008_m3: arrondi(el.A2008),
          prelevement_2009_m3: arrondi(el.A2009),
          prelevement_2010_m3: arrondi(el.A2010),
          prelevement_2011_m3: arrondi(el.A2011),
          prelevement_2012_m3: arrondi(el.A2012),
          prelevement_2013_m3: arrondi(el.A2013),
          prelevement_2014_m3: arrondi(el.A2014),
          prelevement_2015_m3: arrondi(el.A2015),
          prelevement_2016_m3: arrondi(el.A2016),
          prelevement_2017_m3: arrondi(el.A2017),
          prelevement_2018_m3: arrondi(el.A2018),
          prelevement_2019_m3: arrondi(el.A2019),
          prelevement_2020_m3: arrondi(el.A2020)
        };
      });
    },
    EtatCoursEau: (etatCoursDeau: ExportCoursDeau[]) => {
      return etatCoursDeau.map((el) => {
        return {
          nom_cours_d_eau: el.cours_d_eau,
          etat_cours_d_eau:
            el.etat_ecologique === '1'
              ? 'Très bon'
              : el.etat_ecologique === '2'
                ? 'Bon'
                : el.etat_ecologique === '3'
                  ? 'Moyen'
                  : el.etat_ecologique === '4'
                    ? 'Médiocre'
                    : el.etat_ecologique === '5'
                      ? 'Mauvais'
                      : 'Indéterminé',
          longueur_m: arrondi(el.longueur),
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          region: el.region
        };
      });
    },
    QualiteSitesBaignade: (
      qualiteSitesBaignade: QualiteSitesBaignadeModel[]
    ) => {
      return qualiteSitesBaignade.map((el) => {
        return {
          libelle_geographique: el.libelle_geographique,
          libelle_departement: el.libelle_departement,
          departement: el.departement,
          latitude: el.latitude,
          longitude: el.longitude,
          point_d_eau: el.nom_site,
          qualite_eau_2025: el.qualite
        };
      });
    }
  },
  biodiversite: {
    EspacesNaf: (espacesNaf: ConsommationNAF[]) => {
      return espacesNaf.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          region: el.region,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          naf11art12: arrondi(el.naf11art12),
          art11act12: arrondi(el.art11act12),
          art11hab12: arrondi(el.art11hab12),
          art11mix12: arrondi(el.art11mix12),
          art11rou12: arrondi(el.art11rou12),
          art11fer12: arrondi(el.art11fer12),
          art11inc12: arrondi(el.art11inc12),
          naf12art13: arrondi(el.naf12art13),
          art12act13: arrondi(el.art12act13),
          art12hab13: arrondi(el.art12hab13),
          art12mix13: arrondi(el.art12mix13),
          art12rou13: arrondi(el.art12rou13),
          art12fer13: arrondi(el.art12fer13),
          art12inc13: arrondi(el.art12inc13),
          naf13art14: arrondi(el.naf13art14),
          art13act14: arrondi(el.art13act14),
          art13hab14: arrondi(el.art13hab14),
          art13mix14: arrondi(el.art13mix14),
          art13rou14: arrondi(el.art13rou14),
          art13fer14: arrondi(el.art13fer14),
          art13inc14: arrondi(el.art13inc14),
          naf14art15: arrondi(el.naf14art15),
          art14act15: arrondi(el.art14act15),
          art14hab15: arrondi(el.art14hab15),
          art14mix15: arrondi(el.art14mix15),
          art14rou15: arrondi(el.art14rou15),
          art14fer15: arrondi(el.art14fer15),
          art14inc15: arrondi(el.art14inc15),
          naf15art16: arrondi(el.naf15art16),
          art15act16: arrondi(el.art15act16),
          art15hab16: arrondi(el.art15hab16),
          art15mix16: arrondi(el.art15mix16),
          art15rou16: arrondi(el.art15rou16),
          art15fer16: arrondi(el.art15fer16),
          art15inc16: arrondi(el.art15inc16),
          naf16art17: arrondi(el.naf16art17),
          art16act17: arrondi(el.art16act17),
          art16hab17: arrondi(el.art16hab17),
          art16mix17: arrondi(el.art16mix17),
          art16rou17: arrondi(el.art16rou17),
          art16fer17: arrondi(el.art16fer17),
          art16inc17: arrondi(el.art16inc17),
          naf17art18: arrondi(el.naf17art18),
          art17act18: arrondi(el.art17act18),
          art17hab18: arrondi(el.art17hab18),
          art17mix18: arrondi(el.art17mix18),
          art17rou18: arrondi(el.art17rou18),
          art17fer18: arrondi(el.art17fer18),
          art17inc18: arrondi(el.art17inc18),
          naf18art19: arrondi(el.naf18art19),
          art18act19: arrondi(el.art18act19),
          art18hab19: arrondi(el.art18hab19),
          art18mix19: arrondi(el.art18mix19),
          art18rou19: arrondi(el.art18rou19),
          art18fer19: arrondi(el.art18fer19),
          art18inc19: arrondi(el.art18inc19),
          naf19art20: arrondi(el.naf19art20),
          art19act20: arrondi(el.art19act20),
          art19hab20: arrondi(el.art19hab20),
          art19mix20: arrondi(el.art19mix20),
          art19rou20: arrondi(el.art19rou20),
          art19fer20: arrondi(el.art19fer20),
          art19inc20: arrondi(el.art19inc20),
          naf20art21: arrondi(el.naf20art21),
          art20act21: arrondi(el.art20act21),
          art20hab21: arrondi(el.art20hab21),
          art20mix21: arrondi(el.art20mix21),
          art20rou21: arrondi(el.art20rou21),
          art20fer21: arrondi(el.art20fer21),
          art20inc21: arrondi(el.art20inc21),
          naf21art22: arrondi(el.naf21art22),
          art21act22: arrondi(el.art21act22),
          art21hab22: arrondi(el.art21hab22),
          art21mix22: arrondi(el.art21mix22),
          art21rou22: arrondi(el.art21rou22),
          art21fer22: arrondi(el.art21fer22),
          art21inc22: arrondi(el.art21inc22),
          naf22art23: arrondi(el.naf22art23),
          art22act23: arrondi(el.art22act23),
          art22hab23: arrondi(el.art22hab23),
          art22mix23: arrondi(el.art22mix23),
          art22rou23: arrondi(el.art22rou23),
          art22fer23: arrondi(el.art22fer23),
          art22inc23: arrondi(el.art22inc23),
          naf23art24: arrondi(el.naf23art24),
          art23act24: arrondi(el.art23act24),
          art23hab24: arrondi(el.art23hab24),
          art23mix24: arrondi(el.art23mix24),
          art23rou24: arrondi(el.art23rou24),
          art23fer24: arrondi(el.art23fer24),
          art23inc24: arrondi(el.art23inc24),
          naf24art25: arrondi(el.naf24art25),
          art24act25: arrondi(el.art24act25),
          art24hab25: arrondi(el.art24hab25),
          art24mix25: arrondi(el.art24mix25),
          art24rou25: arrondi(el.art24rou25),
          art24fer25: arrondi(el.art24fer25),
          art24inc25: arrondi(el.art24inc25),
          naf11art25: arrondi(el.naf11art25),
          art11act25: arrondi(el.art11act25),
          art11hab25: arrondi(el.art11hab25),
          art11mix25: arrondi(el.art11mix25),
          art11inc25: arrondi(el.art11inc25),
          art11rou25: arrondi(el.art11rou25),
          art11fer25: arrondi(el.art11fer25),
          artcom1125: arrondi(el.artcom1125)
        };
      });
    },
    agricultureBio: (agricultureBio: AgricultureBio[]) =>
      agricultureBio.map((bio) => {
        return {
          code_epci: bio.epci,
          libelle_epci: bio.libelle_epci,
          variable: bio.VARIABLE,
          sous_champ: bio.LIBELLE_SOUS_CHAMP,
          nombre_exploitations_2024: bio.nombre_2024,
          surface_2024_ha: arrondi(bio.surface_2024),
          nombre_exploitations_2023: bio.nombre_2023,
          surface_2023_ha: arrondi(bio.surface_2023),
          nombre_exploitations_2022: bio.nombre_2022,
          surface_2022_ha: arrondi(bio.surface_2022),
          nombre_exploitations_2021: bio.nombre_2021,
          surface_2021_ha: arrondi(bio.surface_2021),
          nombre_exploitations_2020: bio.nombre_2020,
          surface_2020_ha: arrondi(bio.surface_2020),
          nombre_exploitations_2019: bio.nombre_2019,
          surface_2019_ha: arrondi(bio.surface_2019),
          nombre_exploitations_2018: bio.nombre_2018,
          surface_2018_ha: arrondi(bio.surface_2018),
          nombre_exploitations_2017: bio.nombre_2017,
          surface_2017_ha: arrondi(bio.surface_2017),
          nombre_exploitations_2016: bio.nombre_2016,
          surface_2016_ha: arrondi(bio.surface_2016),
          nombre_exploitations_2015: bio.nombre_2015,
          surface_2015_ha: arrondi(bio.surface_2015),
          nombre_exploitations_2014: bio.nombre_2014,
          surface_2014_ha: arrondi(bio.surface_2014),
          nombre_exploitations_2013: bio.nombre_2013,
          surface_2013_ha: arrondi(bio.surface_2013),
          nombre_exploitations_2012: bio.nombre_2012,
          surface_2012_ha: arrondi(bio.surface_2012),
          nombre_exploitations_2011: bio.nombre_2011,
          surface_2011_ha: arrondi(bio.surface_2011),
          nombre_exploitations_2010: bio.nombre_2010,
          surface_2010_ha: arrondi(bio.surface_2010),
          nombre_exploitations_2009: bio.nombre_2009,
          surface_2009_ha: arrondi(bio.surface_2009),
          nombre_exploitations_2008: bio.nombre_2008,
          surface_2008_ha: arrondi(bio.surface_2008)
        };
      }),
    aot40: (aot40: AOT40[]) => {
      return aot40.map((el) => {
        return {
          nom_site: el.nom_site,
          'valeur brute (µg/m³)': arrondi(el.valeur),
          latitude: el.latitude,
          longitude: el.longitude
        };
      });
    }
  },
  gestionRisques: {
    RGA: (rga: RGAdb[]) => {
      return rga.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          region: el.region,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          nb_logement: el.nb_logement,
          nb_logement_alea_moyen_fort: el.nb_logement_alea_moyen_fort,
          nb_logement_alea_faible: el.nb_logement_alea_faible,
          nb_logement_sans_alea: el.nb_logement_sans_alea,
          nb_logement_alea_moyen_fort_avant_1920:
            el.nb_logement_alea_moyen_fort_avant_1920,
          nb_logement_alea_moyen_fort_1920_1945:
            el.nb_logement_alea_moyen_fort_1920_1945,
          nb_logement_alea_moyen_fort_1945_1975:
            el.nb_logement_alea_moyen_fort_1945_1975,
          nb_logement_alea_moyen_fort_apres_1975:
            el.nb_logement_alea_moyen_fort_apres_1975,
          nb_logement_alea_faible_avant_1920:
            el.nb_logement_alea_faible_avant_1920,
          nb_logement_alea_faible_1920_1945:
            el.nb_logement_alea_faible_1920_1945,
          nb_logement_alea_faible_1945_1975:
            el.nb_logement_alea_faible_1945_1975,
          nb_logement_alea_faible_apres_1975:
            el.nb_logement_alea_faible_apres_1975,
          surface_commune_m2: arrondi(el.surface_commune),
          surface_alea_faible_commune_m2: arrondi(el.surface_alea_faible_commune),
          surface_alea_moyen_fort_commune_m2:
            arrondi(el.surface_alea_moyen_fort_commune),
          part_logement_alea_moyen_fort_avant_1920:
            arrondi(el.part_logement_alea_moyen_fort_avant_1920),
          part_logement_alea_moyen_fort_1920_1945:
            arrondi(el.part_logement_alea_moyen_fort_1920_1945),
          part_logement_alea_moyen_fort_1945_1975:
            arrondi(el.part_logement_alea_moyen_fort_1945_1975),
          part_logement_alea_moyen_fort_apres_1975:
            arrondi(el.part_logement_alea_moyen_fort_apres_1975),
          part_logement_alea_faible_avant_1920:
            arrondi(el.part_logement_alea_faible_avant_1920),
          part_logement_alea_faible_1920_1945:
            arrondi(el.part_logement_alea_faible_1920_1945),
          part_logement_alea_faible_1945_1975:
            arrondi(el.part_logement_alea_faible_1945_1975),
          part_logement_alea_faible_apres_1975:
            arrondi(el.part_logement_alea_faible_apres_1975),
          part_alea_faible_commune: arrondi(el.part_alea_faible_commune),
          part_alea_moyen_fort_commune: arrondi(el.part_alea_moyen_fort_commune)
        };
      });
    },
    FeuxForet: (incendiesForet: IncendiesForet[]) => {
      return incendiesForet.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          region: el.region,
          nature: el.nature,
          annee: el.annee,
          surface_parcourue_km2: arrondi(el.surface_parcourue),
          surface_foret_km2: arrondi(el.surface_foret),
          surface_maquis_garrigues_km2: arrondi(el.surface_maquis_garrigues),
          autres_surfaces_naturelles_hors_foret_km2:
            arrondi(el.autres_surfaces_naturelles_hors_foret),
          surfaces_agricoles_km2: arrondi(el.surfaces_agricoles),
          surfaces_non_boisees_km2: arrondi(el.surfaces_non_boisees),
          surfaces_non_boisees_artificialisees_km2:
            arrondi(el.surfaces_non_boisees_artificialisees),
          surfaces_non_boisees_naturelles_km2:
            arrondi(el.surfaces_non_boisees_naturelles),
          surface_autres_terres_boisees_km2: arrondi(el.surface_autres_terres_boisees),
          autres_surfaces_km2: arrondi(el.autres_surfaces)
        };
      });
    },
    ArretesCatnat: (arretesCatnat: ArreteCatNat[]) => {
      return arretesCatnat.map((item) => {
        return {
          code_geographique: item.code_geographique,
          libelle_geographique: item.libelle_geographique,
          code_epci: item.epci,
          libelle_epci: item.libelle_epci,
          code_departement: item.departement,
          libelle_departement: item.libelle_departement,
          region: item.region,
          ept: item.ept,
          code_pnr: item.code_pnr,
          libelle_pnr: item.libelle_pnr,
          libelle_petr: item.libelle_petr,
          code_polem: listePolem(item.code_polem),
          libelle_polem: listePolem(item.libelle_polem),
          date_debut_catastrophe: item.dat_deb,
          date_fin_catastrophe: item.dat_fin,
          date_publication_arrete: item.dat_pub_arrete,
          libelle_risque: item.lib_risque_jo
        };
      });
    },
    SecheressesPassees: (secheressesPassees: SecheressesPasseesModel[]) => {
      return secheressesPassees.map((el) => {
        return {
          code_geographique: el.code_geographique,
          libelle_geographique: el.libelle_geographique,
          code_epci: el.epci,
          libelle_epci: el.libelle_epci,
          code_departement: el.departement,
          libelle_departement: el.libelle_departement,
          region: el.region,
          ept: el.ept,
          code_pnr: el.code_pnr,
          libelle_pnr: el.libelle_pnr,
          libelle_petr: el.libelle_petr,
          code_polem: listePolem(el.code_polem),
          libelle_polem: listePolem(el.libelle_polem),
          restrictions: el.restrictions
        };
      });
    }
  },
  sante: {
    Arbovirose: (arbovirose: ArboviroseModel[]) => {
      return arbovirose.map((el) => {
        return {
          Année: el.annee,
          Département: el.departement,
          'Nombre de cas autochtones': el.nb_cas_autochtones,
          'Nombre de cas importés': el.nb_cas_importes
        };
      });
    },
    Ambroisie: (presence: Record<string, string>) => {
      return Object.entries(presence).map(([code, classe]) => {
        return {
          'Code département': code,
          Département: (departementsNoms as Record<string, string>)[code],
          'Nombre de communes avec au moins un signalement (2005-2025)': classe
        };
      });
    }
  },
  batiment: {
    InondationDebordement: (donnees: InondationsDebordementModel[]) => {
      const valeur = (epci: string, indicateur: string) =>
        arrondi(
          donnees.find(
            (el) => el.epci === epci && el.indicateur_exposition === indicateur
          )?.valeur_exposition
        ) ?? 'secret statistique';
      return [...new Map(donnees.map((el) => [el.epci, el.libelle_epci]))].map(
        ([epci, libelleEpci]) => {
          return {
            'Code EPCI': epci,
            EPCI: libelleEpci,
            'Surface exposée (km²)': valeur(epci, 'Surface_exposee_km2'),
            'Part de la surface exposée (%)': valeur(epci, 'Part_surface_exposee'),
            'Population exposée': valeur(epci, 'Pop_exposee'),
            'Part de la population exposée (%)': valeur(epci, 'Part_pop_exposee'),
            'Logements exposés': valeur(epci, 'Logements_exposes'),
            'Part des logements exposés (%)': valeur(epci, 'Part_logements_exposes'),
            'Logements sans étage exposés': valeur(epci, 'Logements_sans_etage_exposes')
          };
        }
      );
    }
  },
  sylviculture: {
    ForetsCommunales: (foretsCommunales: ForetsCommunalesModel[]) => {
      return foretsCommunales.map((el) => {
        return {
          'Code commune': el.code_geographique,
          Commune: el.libelle_geographique,
          'Code EPCI': el.epci,
          EPCI: el.libelle_epci,
          'Surface de forêt possédée (ha)': arrondi(el.surface_foret_possedee_ha),
          'Dont surface sur la commune (ha)': arrondi(el.surface_foret_possedee_sur_territoire_ha),
          'Dont surface sur d’autres communes (ha)':
            el.surface_foret_possedee_ha === null ||
            el.surface_foret_possedee_sur_territoire_ha === null
              ? null
              : arrondi(
                  el.surface_foret_possedee_ha -
                    el.surface_foret_possedee_sur_territoire_ha
                )
        };
      });
    },
    EmploisSylviculture: (emploisSylviculture: EmploisSylvicultureModel[]) => {
      return emploisSylviculture.map((el) => {
        return {
          'Code commune': el.code_geographique,
          Commune: el.libelle_geographique,
          'Code EPCI': el.epci,
          EPCI: el.libelle_epci,
          'Postes salariés en sylviculture et exploitation forestière':
            arrondi(el.postes_sylviculture),
          'Postes salariés en travail du bois': arrondi(el.postes_travail_bois),
          'Postes salariés, tous secteurs': arrondi(el.postes_total)
        };
      });
    }
  },
  tourisme: {
    StationsSki: (stationsSki: StationsSkiModel[]) => {
      return stationsSki.flatMap((el) =>
        el.stations.map((station) => ({
          'Code commune': el.code_geographique,
          Commune: el.libelle_geographique,
          'Code EPCI': el.epci,
          EPCI: el.libelle_epci,
          Station: station.nom,
          'Taille de la station': station.taille,
          'Moment de puissance de la station (km·skieurs/h)': arrondi(station.momentPuissance),
          'Âge du parc de remontées mécaniques (ans)': arrondi(station.ageParc)
        }))
      );
    },
    NombreCampings: (communes: TableCommuneModel[]) =>
      communes.map((el) => ({
        'Code commune': el.code_geographique,
        Commune: el.libelle_geographique,
        'Code EPCI': el.epci,
        EPCI: el.libelle_epci,
        'Nombre de campings': el.nombre_campings
      })),
    EauPreleveeTourisme: (
      prelevements: {
        categorie: string;
        volume: number;
        detail?: { categorie: string; volume: number }[];
      }[],
      total: number
    ) =>
      [...prelevements]
        .sort((a, b) =>
          a.categorie === 'Non détaillé' ? 1 : b.categorie === 'Non détaillé' ? -1 : b.volume - a.volume
        )
        .flatMap(({ categorie, volume, detail }) =>
          (detail ?? [{ categorie: null, volume }]).map((ligne) => ({
            Activité: categorie,
            Détail: ligne.categorie,
            "Prélèvements d'eau (millions de m³ par an)": ligne.volume,
            'Part du total (%)': Math.round((1000 * ligne.volume) / total) / 10
          }))
        )
  },
  foret: {
    SurfaceForet: (communes: TableCommuneModel[]) =>
      communes.map((el) => ({
        'Code commune': el.code_geographique,
        Commune: el.libelle_geographique,
        'Code EPCI': el.epci,
        EPCI: el.libelle_epci,
        'Surface de la commune (ha)': arrondi(el.surface_commune_ha),
        'Surface de forêt (ha)': arrondi(el.surface_foret_ha),
        'Taux de boisement (%)':
          el.surface_foret_ha === null || el.surface_commune_ha === null || el.surface_commune_ha <= 0
            ? null
            : arrondi(Math.min(1, el.surface_foret_ha / el.surface_commune_ha) * 100)
      })),
    DeficitFoliaire: (communes: TableCommuneModel[], valeursGreco: ValeursGreco) => {
      const evolution = (valeur: string) =>
        valeur === 'hausse' ? 'Perte de feuillage aggravée' : 'Stable';
      return communes.flatMap((el) => {
        const surfaces = el.surfaces_greco_ha ?? [];
        const total = surfaces.reduce((acc, surface) => acc + surface, 0);
        const greco = el.codes_greco?.[0] ? valeursGreco[el.codes_greco[0]] : undefined;
        if (!greco || !total) return [];
        return [
          {
            'Code commune': el.code_geographique,
            Commune: el.libelle_geographique,
            'Code EPCI': el.epci,
            EPCI: el.libelle_epci,
            'Grande région écologique principale': greco.libelle,
            'Part de la commune dans cette région (%)': Math.round((surfaces[0] / total) * 100),
            'Déficit foliaire médian des feuillus, 2020-2025 (%)': greco.feuillus,
            'Feuillus : évolution par rapport à 2015-2020': evolution(greco.evolutionFeuillus),
            'Déficit foliaire médian des résineux, 2020-2025 (%)': greco.resineux,
            'Résineux : évolution par rapport à 2015-2020': evolution(greco.evolutionResineux)
          }
        ];
      });
    },
    MortaliteArbres: (valeurs: Record<string, ValeursMortaliteArbres>) =>
      Object.entries(valeurs).map(([code, el]) => ({
        'Code département': code,
        Département: (departementsNoms as Record<string, string>)[code],
        'Mortalité des arbres, 2016-2024 (m³/ha/an)': el.mortalite_2016_2024 ?? 'estimation trop imprécise',
        'Intervalle de confiance à 95 %, 2016-2024 (± m³/ha/an)': el.ic_2016_2024 ?? 'estimation trop imprécise',
        'Mortalité des arbres, 2005-2013 (m³/ha/an)': el.mortalite_2005_2013 ?? 'estimation trop imprécise',
        'Intervalle de confiance à 95 %, 2005-2013 (± m³/ha/an)': el.ic_2005_2013 ?? 'estimation trop imprécise'
      }))
  }
};

export const ThematiquesExports = {
  inconfortThermique: (inconfortThermique: InconfortThermique[]) => {
    return inconfortThermique.map((el) => {
      return {
        code_geographique: el.code_geographique,
        libelle_geographique: el.libelle_geographique,
        code_epci: el.epci,
        libelle_epci: el.libelle_epci,
        ept: el.ept,
        code_pnr: el.code_pnr,
        libelle_pnr: el.libelle_pnr,
        libelle_petr: el.libelle_petr,
        code_departement: el.departement,
        libelle_departement: el.libelle_departement,
        region: el.region,
        '1968_population_de_moins_de_4_ans': el.under_4_sum_1968,
        '1968_population_de_4_a_80_ans': el.to_80_sum_1968,
        '1968_population_de_plus_de_80_ans': el.over_80_sum_1968,
        '1975_population_de_moins_de_4_ans': el.under_4_sum_1975,
        '1975_population_de_4_a_80_ans': el.to_80_sum_1975,
        '1975_population_de_plus_de_80_ans': el.over_80_sum_1975,
        '1982_population_de_moins_de_4_ans': el.under_4_sum_1982,
        '1982_population_de_4_a_80_ans': el.to_80_sum_1982,
        '1982_population_de_plus_de_80_ans': el.over_80_sum_1982,
        '1990_population_de_moins_de_4_ans': el.under_4_sum_1990,
        '1990_population_de_4_a_80_ans': el.to_80_sum_1990,
        '1990_population_de_plus_de_80_ans': el.over_80_sum_1990,
        '1999_population_de_moins_de_4_ans': el.under_4_sum_1999,
        '1999_population_de_4_a_80_ans': el.to_80_sum_1999,
        '1999_population_de_plus_de_80_ans': el.over_80_sum_1999,
        '2009_population_de_moins_de_4_ans': el.under_4_sum_2009,
        '2009_population_de_4_a_80_ans': el.to_80_sum_2009,
        '2009_population_de_plus_de_80_ans': el.over_80_sum_2009,
        '2014_population_de_moins_de_4_ans': el.under_4_sum_2014,
        '2014_population_de_4_a_80_ans': el.to_80_sum_2014,
        '2014_population_de_plus_de_80_ans': el.over_80_sum_2014,
        '2020_population_de_moins_de_4_ans': el.under_4_sum_2020,
        '2020_population_de_4_a_80_ans': el.to_80_sum_2020,
        '2020_population_de_plus_de_80_ans': el.over_80_sum_2020,
        travail_agriculture: Round(Number(el.NA5AZ_sum), 0),
        travail_industries: Round(Number(el.NA5BE_sum), 0),
        travail_construction: Round(Number(el.NA5FZ_sum), 0),
        travail_commerces: Round(Number(el.NA5GU_sum), 0),
        travail_administration: Round(Number(el.NA5OQ_sum), 0),
        age_bati_pre_1919: el.age_bati_pre_19,
        age_bati_1919_1945: el.age_bati_19_45,
        age_bati_1946_1990: el.age_bati_46_90,
        age_bati_1991_2005: el.age_bati_91_05,
        age_bati_post_2006: el.age_bati_post06,
        surface_artificialisee_ha: el.clc_1_artificialise,
        surface_agricole_ha: el.clc_2_agricole,
        surface_foret_et_espaces_semi_naturels_ha: el.clc_3_foret_semiNaturel,
        surface_zone_humide_ha: el.clc_4_humide,
        surface_en_eau_ha: el.clc_5_eau
      };
    });
  }
  // GestionRisques: (gestionRisques)
};
