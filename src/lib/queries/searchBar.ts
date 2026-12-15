'use server';

import { CollectivitesSearchbarWithType } from '../postgres/models';
import { AllTerritoires } from './territoiresQueries';

const LONGUEUR_MAX_RECHERCHE = 200;

const rechercheValide = (collectivite: unknown): collectivite is string =>
  typeof collectivite === 'string' &&
  collectivite.length <= LONGUEUR_MAX_RECHERCHE;

// Recherche tous types de territoires confondus (sans filtre par type)
export const GetAllTerritoires = async (
  collectivite: string
): Promise<CollectivitesSearchbarWithType[]> => {
  if (!rechercheValide(collectivite)) return [];
  const timeoutPromise = new Promise<[]>((resolve) =>
    setTimeout(() => {
      resolve([]);
    }, 1000)
  );
  const dbQuery = (async () => {
    try {
      return await AllTerritoires(collectivite);
    } catch (error) {
      console.error(error);
      return [];
    }
  })();
  return Promise.race([dbQuery, timeoutPromise]);
};
