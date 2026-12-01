import { StationSki } from "@/lib/postgres/models";
import { Round } from "@/lib/utils/reusableFunctions/round";
import { Sum } from "@/lib/utils/reusableFunctions/sum";

export const CoursDeauTooltip = (coursDeau: string, color: string) => {
  return `
    <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0.5rem; gap: 0.5rem; align-items: center; width: max-content;">
      <div
      style="background-color: ${color}; width: 1rem; height: 1rem; border-radius: 2px; border: 0.5px solid #161616"
      ></div>
      <p style="font-size: 0.875; font-family: Marianne; font-weight: 400; margin: 0">${coursDeau.charAt(0).toUpperCase() + coursDeau.slice(1)}</p> 
    </div>
  `;
};

export const AOT40Tooltip = (sitesInCluster: string[]) => {
  const displayedSites = sitesInCluster.slice(0, 10);
  return `
    <div style="padding: 0.25rem;">
      <div style="font-size: 0.75rem; font-family: Marianne; font-weight: 400; border-bottom: 1px solid #B8B8B8; margin-bottom: 0.5rem;">
        Dans ce regroupement :
      </div>
      <div style="display: flex; flex-direction: column; font-size: 10px; font-family: Marianne; font-weight: 700;">
        ${displayedSites.map((site) => `<div>${site}</div>`).join('')}
        ${sitesInCluster.length > 10 ? '<div>...</div>' : ''}
      </div>
    </div>`;
};

export const CatnatTooltip = (restCatnat: object, communeName: string) => {
  const keys = Object.keys(restCatnat);
  const values = Object.values(restCatnat);
  const sum = Sum(values);
  return `
    <div style="
      font-size: 1rem;
      font-family: Marianne;
      font-weight: 700;
      padding: 0 0 1rem;
    ">
      ${communeName} : ${sum} arrêté(s) au total
    </div>
      ${keys.map(
    (el, i) => `
          <div style="
            margin: 0;
            padding: 0 0 0.25rem;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            gap: 0.5rem;
            font-size: 0.875rem;
            font-family: Marianne;
            font-weight: 400;
          ">
            ${el} : <b> ${values[i]}</b>
          </div>`
  ).join(' ')}`;
};

export const EspacesNafTooltip = (communeName: string, naf: number) => {
  return `
    <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0; width: max-content;">
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">${communeName} : </p> 
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 700; margin: 0"> ${Round(naf / 10000, 1)} hectare(s)</p>
    </div>
  `;
};

export const SurfacesIrrigueesTooltip = (communeName: string, surfacesIrriguees: number | null) => {
  return `
    <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0; width: max-content;">
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">${communeName} : </p> 
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 700; margin: 0"> 
        ${surfacesIrriguees === null ? 'Secret statistique' : isNaN(surfacesIrriguees) ? 'Aucune donnée' : `${surfacesIrriguees} %`}
      </p>
    </div>
  `;
};

export const ForetsCommunalesTooltip = (
  communeName: string,
  surface: number | null,
  surfaceExterieur: number | null
) => {
  const hectares = (valeur: number | null) =>
    valeur === null
      ? 'Aucune donnée'
      : valeur < 0.01
        ? '0 ha'
        : valeur < 1
          ? 'moins d’1 ha'
          : `${Round(valeur, 0)} ha`;
  return `
      <div style="display: flex; flex-direction: column; justify-content: space-between; padding: 0; width: max-content;">
        <p style="font-size: 1rem; font-family: Marianne; font-weight: 700; margin: 0 0 0.5rem">${communeName}</p>
        <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">
          Forêt appartenant à la commune : <b>${hectares(surface)}</b>
        </p>
        ${surfaceExterieur !== null && surfaceExterieur >= 0.01 ? `<p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">
          Dont forêt située sur d’autres communes : <b>${hectares(surfaceExterieur)}</b>
        </p>` : ''}
      </div>
  `;
};

export const SurfaceForetTooltip = (
  communeName: string,
  surfaceForet: number | null,
  taux: number | null
) => {
  return `
      <div style="display: flex; flex-direction: column; justify-content: space-between; padding: 0; width: max-content;">
        <p style="font-size: 1rem; font-family: Marianne; font-weight: 700; margin: 0 0 0.5rem">${communeName}</p>
        <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">
          Surface de forêt : <b>${surfaceForet === null ? 'Aucune donnée' : `${Round(surfaceForet, 0)} ha`}</b>
        </p>
        <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">
          Taux de boisement : <b>${taux === null ? 'Aucune donnée' : `${Round(taux * 100, 0)} %`}</b>
        </p>
      </div>
  `;
};

export const PartCommuneTooltip = (
  communeName: string,
  libelle: string,
  valeur: string
) => {
  return `
      <div style="display: flex; flex-direction: column; justify-content: space-between; padding: 0; width: max-content;">
        <p style="font-size: 1rem; font-family: Marianne; font-weight: 700; margin: 0 0 0.5rem">${communeName}</p>
        <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">
          ${libelle} : <b>${valeur}</b>
        </p>
      </div>
  `;
};

export const StationsSkiTooltip = (communeName: string, stations: StationSki[]) => {
  const lignes = stations.length
    ? stations
        .map(
          (station) => `<p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">
          ${station.nom} : <b>${station.taille.toLowerCase()}</b>, parc de <b>${station.ageParc} ans</b>
        </p>`
        )
        .join('')
    : `<p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">Aucune station de ski</p>`;
  return `
      <div style="display: flex; flex-direction: column; justify-content: space-between; padding: 0; width: max-content;">
        <p style="font-size: 1rem; font-family: Marianne; font-weight: 700; margin: 0 0 0.5rem">${communeName}</p>
        ${lignes}
      </div>
  `;
};

export const FragiliteEconomiqueTooltip = (communeName: string, value: number) => {
  return `
      <div style="display: flex; flex-direction: column; justify-content: space-between; padding: 0; width: max-content;">
        <p style="font-size: 1rem; font-family: Marianne; font-weight: 400; margin: 0 0 0.5rem">${communeName}</p> 
        <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0"> 
          ${isNaN(value) ? 'Aucune donnée' : `Part des ménages en précarité : <b>${Round(100 * Number(value), 0)} %</b>`}
        </p>
      </div>
  `;
}

export const DensiteBatiTooltip = (communeName: string, value: number) => {
  return `
      <div style="display: flex; flex-direction: column; justify-content: space-between; padding: 0; width: max-content;">
        <p style="font-size: 1rem; font-family: Marianne; font-weight: 400; margin: 0">${communeName}</p> 
        <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 700; margin: 0"> 
          Densité du bâti : ${Round(value, 2)}
        </p>
      </div>
  `;
}

export const getO3Color = (valeur: number): string => {
  const valeurArrondie = Number(Round(valeur, 0));
  if (valeurArrondie >= 40) return '#B982B2';
  if (valeurArrondie >= 35) return '#C97189';
  if (valeurArrondie >= 30) return '#E06060';
  if (valeurArrondie >= 25) return '#F37D7D';
  if (valeurArrondie >= 20) return '#FC9999';
  if (valeurArrondie >= 15) return '#FFAB66';
  if (valeurArrondie >= 12) return '#FFBD6B';
  if (valeurArrondie >= 10) return '#FFD97A';
  if (valeurArrondie >= 8) return '#F5E290';
  if (valeurArrondie >= 6) return '#DFEC7B';
  if (valeurArrondie === 5) return '#C4E8A3';
  if (valeurArrondie === 4) return '#A6E4D3';
  if (valeurArrondie === 3) return '#85E6D8';
  if (valeurArrondie === 2) return '#A4F5EE';
  if (valeurArrondie === 1) return '#C8F3EE';
  return '#E0F9F7';
};

export const O3Tooltip = (valeur: number, color: string) => {
  return `
    <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0.5rem; gap: 0.5rem; align-items: center; width: max-content;">
      <div style="background-color: ${color}; width: 1rem; height: 1rem; border-radius: 2px; border: 0.5px solid #161616"></div>
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">Nombre de jours : <b>${Round(valeur, 2)}</b></p>
    </div>
  `;
}

export const AOT40TooltipDispersion = (valeur: number, color: string) => {
  return `
    <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0.5rem; gap: 0.5rem; align-items: center; width: max-content;">
      <div style="background-color: ${color}; width: 1rem; height: 1rem; border-radius: 2px; border: 0.5px solid #161616"></div>
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">Valeur : <b>${Round(valeur, 0)}</b></p>
    </div>
  `;
}

export const getAOT40Color = (valeur: number): string => {
  const valeurArrondie = Number(Round(valeur, 0));
  if (valeurArrondie >= 18000) return '#B982B2';
  if (valeurArrondie >= 15000) return '#C97189';
  if (valeurArrondie >= 12000) return '#E06060';
  if (valeurArrondie >= 11000) return '#F37D7D';
  if (valeurArrondie >= 10000) return '#FC9999';
  if (valeurArrondie >= 9000) return '#FFAB66';
  if (valeurArrondie >= 6000) return '#F5E290';
  if (valeurArrondie >= 3000) return '#C4E8A3';
  if (valeurArrondie > 0) return '#A4F5EE';
  return '#E0F9F7';
};

export const O3StationsTooltip = (valeur: number, color: string, site: string) => {
  return `
    <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0.5rem; gap: 0.5rem; align-items: center; width: inherit;">
      <div style="background-color: ${color}; width: 1rem; height: 1rem; border-radius: 2px; border: 0.5px solid #161616"></div>
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">${site} : <b>${valeur} µg/m³</b></p>
    </div>
  `;
}

export const Patch4Tooltip = (ville: string, aggravation: string, color: string) => {
  return `
    <div>
      <p style="font-size: 1rem; font-family: Marianne; font-weight: 600; margin: 0">${ville}</p>
      <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0.25rem; gap: 0.5rem; align-items: center; width: max-content;">
        <div
        style="background-color: ${color}; width: 1rem; height: 1rem; border-radius: 2px; border: 0.5px solid #161616"
        ></div>
        <p style="font-size: 1rem; font-family: Marianne; font-weight: 400; margin: 0">${aggravation}</p> 
      </div>
    </div>
  `;
};

export const MoustiqueTigreTooltip = (nomDepartement: string, valeur: string, couleur: string) => {
  return `
    <div style="display: flex; flex-direction: column; padding: 0; width: max-content;">
      <p style="font-size: 1rem; font-family: Marianne; font-weight: 600; margin: 0">${nomDepartement}</p>
      <div style="display: flex; flex-direction: row; justify-content: space-between; padding: 0.25rem; gap: 0.5rem; align-items: center; width: max-content;">
        <div
          style="background-color: ${couleur}; width: 1rem; height: 1rem; border-radius: 2px; border: 0.5px solid #161616"
        ></div>
      <p style="font-size: 1rem; font-family: Marianne; font-weight: 400; margin: 0">${valeur}</p>
      </div>
    </div>
  `;
};

export const DeficitFoliaireTooltip = (nomGreco: string, mediane: number, evolution: 'hausse' | 'stable', couleur: string) => {
  return `
    <div style="display: flex; flex-direction: column; padding: 0; width: max-content;">
      <p style="font-size: 1rem; font-family: Marianne; font-weight: 600; margin: 0">${nomGreco}</p>
      <div style="display: flex; flex-direction: row; padding: 0.25rem 0; gap: 0.5rem; align-items: center; width: max-content;">
        <div
          style="background-color: ${couleur}; width: 1rem; height: 1rem; border-radius: 2px; border: 0.5px solid #161616"
        ></div>
        <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">Médiane 2020-2025 : ${mediane}&nbsp;%</p>
      </div>
      <p style="font-size: 0.875rem; font-family: Marianne; font-weight: 400; margin: 0">${evolution === 'hausse' ? 'En hausse' : 'Stable'} par rapport à la période 2015-2020</p>
    </div>
  `;
};

export const CanopeeTooltip = (heightM: number, color: string) => {
  return `
    <div style="display:flex;align-items:center;gap:0.5rem;padding:0.5rem;font-family:Marianne,sans-serif;font-size:0.875rem;white-space:nowrap;">
      <div style="width:0.75rem;height:0.75rem;border-radius:2px;background:${color};border:0.5px solid #161616;flex-shrink:0;"></div>
      <span><b>Hauteur de canopée :</b> ${Math.round(heightM)} m</span>
    </div>
  `;
}
