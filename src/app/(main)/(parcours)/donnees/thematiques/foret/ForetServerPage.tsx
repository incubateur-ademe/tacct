import { SearchParams } from '@/app/(main)/types';
import { TableCommuneModel } from '@/lib/postgres/models';
import { GetIncendiesForet } from '@/lib/queries/databases/gestionRisques';
import { GetCommunesCoordinates } from '@/lib/queries/postgis/cartographie';
import { DonneesForet } from './DonneesForet';

const ForetServerPage = async (props: {
  searchParams: SearchParams;
  tableCommune: TableCommuneModel[];
}) => {
  const { code, libelle, type } = await props.searchParams;
  const coordonneesCommunes = await GetCommunesCoordinates(code, libelle, type);
  const incendiesForet = await GetIncendiesForet(code, libelle, type);

  return <DonneesForet
    coordonneesCommunes={coordonneesCommunes}
    tableCommune={props.tableCommune}
    incendiesForet={incendiesForet}
  />
};

export default ForetServerPage;
