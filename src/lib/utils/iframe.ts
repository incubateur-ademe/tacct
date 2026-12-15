export const PREFIXE_IFRAME = '/iframe';

const RACINES_IFRAME = [
  '/recherche-territoire',
  '/recherche-territoire-patch4',
  '/thematiques',
  '/donnees',
  '/impacts',
  '/patch4c',
  '/ressources'
];

export type LienResolu = { href: string; nouvelOnglet: boolean };

const extraireChemin = (lien: string) => lien.split(/[?#]/)[0];

export const estCheminIframe = (chemin: string) =>
  chemin === PREFIXE_IFRAME || chemin.startsWith(`${PREFIXE_IFRAME}/`);

export const retirerPrefixeIframe = (chemin: string) =>
  estCheminIframe(chemin) ? chemin.slice(PREFIXE_IFRAME.length) || '/' : chemin;

const existeDansIframe = (chemin: string) =>
  chemin === '/' ||
  RACINES_IFRAME.some((racine) => chemin === racine || chemin.startsWith(`${racine}/`));

// Liens hors pages (API, fichiers statiques) : laissés tels quels.
const estRessourceTechnique = (chemin: string) =>
  chemin.startsWith('/api/') || /\.[a-z0-9]+$/i.test(chemin);

export const resoudreLienInterne = (lien: string, dansIframe: boolean): LienResolu => {
  const chemin = extraireChemin(lien);
  if (
    !dansIframe ||
    !lien.startsWith('/') ||
    lien.startsWith('//') ||
    estCheminIframe(chemin) ||
    estRessourceTechnique(chemin)
  ) {
    return { href: lien, nouvelOnglet: false };
  }
  if (existeDansIframe(chemin)) {
    return {
      href: chemin === '/' ? `${PREFIXE_IFRAME}${lien.slice(1)}` : `${PREFIXE_IFRAME}${lien}`,
      nouvelOnglet: false
    };
  }
  return { href: lien, nouvelOnglet: true };
};
