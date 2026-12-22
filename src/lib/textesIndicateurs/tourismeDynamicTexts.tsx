import { Body } from '@/design-system/base/Textes';
import { StationSki } from '@/lib/postgres/models';

{
  /* Tourisme */
}

// Sources du texte (table databases_v2.stations_ski) :
// « dont le parc de remontées mécaniques a en moyenne […] ans » : moyenne de stations_age_parc des stations du territoire, pondérée par stations_moment_puissance, chaque station comptée une fois
// « En France, la moitié des stations ont un parc de moins de 35 ans » : recalcul du 06/11/2026 à partir des fichiers sources du notebook stations_ski (CAIRN au 1er août 2026 et fichiers INRAE) — sur 236 stations rattachées à une commune, 117 ont un parc de moins de 35 ans, 6 de 35 ans et 113 de plus de 35 ans
export const StationsSkiDynamicText = ({
  stations,
  ageParc,
  type
}: {
  stations: StationSki[];
  ageParc: number | null;
  type: string;
}) => {
  const style = { color: 'var(--gris-dark)' };
  if (!stations.length || ageParc === null) {
    return (
      <Body weight="bold" style={style}>
        Votre commune n’accueille aucune station de ski. La carte présente
        celles des autres communes de votre EPCI.
      </Body>
    );
  }
  const lieu =
    type === 'commune'
      ? 'Votre commune'
      : type === 'epci'
        ? 'Votre EPCI'
        : 'Votre territoire';
  return (
    <Body weight="bold" style={style}>
      {lieu} accueille{' '}
      {stations.length === 1 ? (
        <>une station de ski, {stations[0].nom},</>
      ) : (
        <>{stations.length} stations de ski,</>
      )}{' '}
      dont le parc de remontées mécaniques a en moyenne {ageParc}&nbsp;ans.
      En France, la moitié des stations ont un parc de moins de 35&nbsp;ans.
    </Body>
  );
};

// Sources du texte (databases_v2.table_commune, colonne nombre_campings : Insee, Capacité des communes en hébergement touristique, DS_TOUR_CAP 2026) :
// « accueille […] camping(s) » / « compte […] campings » : somme de nombre_campings des communes du territoire, arrondissements municipaux exclus aux échelles agrégées
// « répartis dans […] de ses […] communes » : nombre de communes du territoire avec nombre_campings > 0, rapporté au nombre de communes renseignées
// « La carte présente ceux des autres communes de votre EPCI » : à l'échelle de la commune, GetTablecommune renvoie toutes les communes de l'EPCI (src/lib/queries/databases/tableCommune.ts)
// « ne sont pas recensés par l'Insee » : Insee, documentation de l'enquête de fréquentation, https://www.insee.fr/fr/metadonnees/source/operation/s2287/coherence-comparabilite — « La fréquentation des campings n'est pas enquêtée dans les Doms » ; communes d'outre-mer mises à NULL dans le notebook nombre_campings
export const NombreCampingsDynamicText = ({
  nombreCampings,
  communesAvecCamping,
  nombreCommunes,
  type
}: {
  nombreCampings: number | null;
  communesAvecCamping: number;
  nombreCommunes: number;
  type: string;
}) => {
  const style = { color: 'var(--gris-dark)' };
  if (nombreCampings === null) {
    return (
      <Body weight="bold" style={style}>
        Les campings des départements et régions d’outre-mer ne sont pas
        recensés par l’Insee.
      </Body>
    );
  }
  if (type === 'commune') {
    return (
      <Body weight="bold" style={style}>
        {nombreCampings === 0
          ? 'Votre commune n’accueille aucun camping.'
          : nombreCampings === 1
            ? 'Votre commune accueille un camping.'
            : `Votre commune accueille ${nombreCampings} campings.`}{' '}
        La carte présente ceux des autres communes de votre EPCI.
      </Body>
    );
  }
  return (
    <Body weight="bold" style={style}>
      {nombreCampings === 0 ? (
        <>Votre territoire n’accueille aucun camping.</>
      ) : nombreCampings === 1 ? (
        <>Votre territoire compte un camping.</>
      ) : (
        <>
          Votre territoire compte {nombreCampings} campings, répartis dans{' '}
          {communesAvecCamping} de ses {nombreCommunes} communes.
        </>
      )}
    </Body>
  );
};

// Sources du texte (databases_v2.secheresses, table_commune.nombre_campings / nombre_hotels / nombre_golfs, stations_ski) :
// « ont passé […] jours en alerte renforcée ou en crise » : jours du 1er juin au 30 septembre où au moins une commune avec camping, hôtel, golf ou station est au niveau alerte renforcée ou crise (src/lib/charts/tourisme.ts)
// nombre_hotels : Insee, DS_TOUR_CAP 2026 (notebook nombre_campings) ; nombre_golfs : Insee, BPE 2025, type F108, installations avec parcours ou practice (notebook nombre_golfs)
// « limiter l’arrosage des golfs […] piscines collectives » : Guide de mise en œuvre des mesures de restriction des usages de l'eau en période de sécheresse, 2026, p. 19-20, https://www.ecologie.gouv.fr/sites/default/files/documents/Guide_secheresse-2026.pdf
// « l’arrêté-cadre sécheresse limite aussi la production de neige de culture » : arrêtés-cadres Savoie 2023-0424 (p. 29), Isère 38-2023-07-10-00009 (p. 23), Haute-Savoie DDT-2024-0474 (guide de lecture, p. 22)
export const RestrictionsEauTourismeDynamicText = ({
  joursForts,
  annee,
  aDesActivites,
  neigeDansLeDepartement,
  type
}: {
  joursForts: number;
  annee: number;
  aDesActivites: boolean;
  neigeDansLeDepartement: boolean;
  type: string;
}) => {
  const style = { color: 'var(--gris-dark)' };
  const lieu = type === 'commune' ? 'votre EPCI' : 'votre territoire';
  if (!aDesActivites) {
    return (
      <Body weight="bold" style={style}>
        Aucun camping, hôtel, golf ni station de ski n’est recensé dans {lieu}.
      </Body>
    );
  }
  const phraseNeige = neigeDansLeDepartement
    ? ' Dans votre département, l’arrêté-cadre sécheresse limite aussi la production de neige de culture et le remplissage des retenues dès le niveau d’alerte.'
    : '';
  if (joursForts === 0) {
    return (
      <Body weight="bold" style={style}>
        À l’été {annee}, les communes de {lieu} qui accueillent un camping, un
        hôtel, un golf ou une station de ski n’ont connu aucun jour en alerte
        renforcée ou en crise.{phraseNeige}
      </Body>
    );
  }
  return (
    <Body weight="bold" style={style}>
      À l’été {annee}, les communes de {lieu} qui accueillent un camping, un
      hôtel, un golf ou une station de ski ont passé {joursForts}&nbsp;{joursForts > 1 ? 'jours' : 'jour'} en
      alerte renforcée ou en crise. À ces niveaux, le guide national prévoit de
      limiter l’arrosage des golfs et d’interdire le remplissage des piscines
      collectives, sauf remise à niveau.{phraseNeige}
    </Body>
  );
};

// Sources du texte : DGE, Gestion de l'eau dans le secteur du tourisme, 2024, https://www.entreprises.gouv.fr/files/files/Publications/2024/Etudes/synthese-etude-gestion-eau.pdf
// « 335 millions de m³ » : p. 6 du PDF — « Prélèvement total du secteur touristique : 335 millions de m3 par an »
// « 59 % pour l'hébergement » : p. 7 — « Si 59 % du prélèvement en eau total est associé au secteur de l'hébergement »
// « 27 % pour la restauration » : p. 6 — « Restauration 89,8 millions de m³, 27 % du prélèvement incluant la part touristique »
export const EauPreleveeTourismeDynamicText = () => (
  <Body weight="bold" style={{ color: 'var(--gris-dark)' }}>
    En France métropolitaine, le tourisme prélève chaque année environ 335
    millions de m³ d’eau, dont 59 % pour l’hébergement et 27 % pour la
    restauration. Cette estimation n’existe qu’à l’échelle nationale, pas
    pour votre territoire.
  </Body>
);
