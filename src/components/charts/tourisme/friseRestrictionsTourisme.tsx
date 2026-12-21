'use client';

import { secheressesBarChartLegend } from '@/components/maps/legends/datavizLegends';
import { LegendCompColor } from '@/components/maps/legends/legendComp';
import { BoutonPrimaireClassic, BoutonSecondaireClassic } from '@/design-system/base/Boutons';
import { Body } from '@/design-system/base/Textes';
import {
  ANNEES_RESTRICTIONS,
  MESURES_GOLFS,
  MESURES_NEIGE,
  MESURES_PISCINES_COLLECTIVES,
  NiveauRestriction
} from '@/lib/charts/tourisme';

const URL_GUIDE_SECHERESSE =
  'https://www.ecologie.gouv.fr/sites/default/files/documents/Guide_secheresse-2026.pdf';

// Jaune de la vigilance adouci par rapport à secheressesBarChartLegend (#FFFF00), trop vif sur la frise
const LEGENDE = [
  { value: 'Aucune restriction', color: '#EEEEEE' },
  ...secheressesBarChartLegend.map((l) => (l.value === 'Vigilance' ? { ...l, color: '#F6D55C' } : l))
];
const NIVEAUX = secheressesBarChartLegend.map((l) => l.value);
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

const styleGrille52: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(52, minmax(0, 1fr))',
  gap: 2
};

const styleBandeau: React.CSSProperties = {
  background: '#E3E3FD',
  color: '#000091',
  padding: '4px 6px',
  borderRadius: 4,
  textAlign: 'center'
};

const styleCellule: React.CSSProperties = {
  borderBottom: '1px solid var(--gris-medium)',
  padding: '10px 14px',
  textAlign: 'left',
  verticalAlign: 'top'
};

const Bandeau = ({ colonnes, texte }: { colonnes: string; texte: string }) => (
  <div style={{ ...styleBandeau, gridColumn: colonnes }}>
    <Body size="xs" weight="bold" style={{ color: '#000091' }}>
      {texte}
    </Body>
  </div>
);

export const FriseRestrictionsTourisme = ({
  semaines,
  annee,
  setAnnee,
  presents,
  aUneStation,
  departementNeige
}: {
  semaines: { debut: Date; niveau: NiveauRestriction }[];
  annee: number;
  setAnnee: (annee: number) => void;
  presents: string[];
  aUneStation: boolean;
  departementNeige: string | null;
}) => {
  const neige = departementNeige ? MESURES_NEIGE[departementNeige] : null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
        <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
          Année :
        </Body>
        {ANNEES_RESTRICTIONS.map((a) => {
          const Bouton = a === annee ? BoutonPrimaireClassic : BoutonSecondaireClassic;
          return (
            <Bouton
              key={a}
              size="xs"
              text={String(a)}
              onClick={() => setAnnee(a)}
              ariaPressed={a === annee}
              style={{ fontWeight: 400 }}
            />
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(140px, 210px) minmax(0, 1fr)',
          columnGap: 16,
          rowGap: 8,
          alignItems: 'start'
        }}
      >
        <div />
        <div style={styleGrille52}>
          <Bandeau colonnes="27 / 36" texte="Haute saison d’été" />
          {aUneStation && <Bandeau colonnes="40 / 49" texte="Remplissage des retenues" />}
        </div>
        {aUneStation && (
          <>
            <div />
            <div style={styleGrille52}>
              <Bandeau colonnes="1 / 14" texte="Production de neige" />
              <Bandeau colonnes="44 / 53" texte="Production de neige" />
            </div>
          </>
        )}
        <div />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, minmax(0, 1fr))' }}>
          {MOIS.map((m) => (
            <Body
              key={m}
              size="xs"
              style={{ color: 'var(--gris-dark)', borderLeft: '1px solid var(--gris-medium)', paddingLeft: 4 }}
            >
              {m}
            </Body>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Body size="sm" weight="bold">
            Présents sur le territoire
          </Body>
          {presents.map((p) => (
            <Body key={p} size="sm" style={{ color: 'var(--gris-dark)' }}>
              {p}
            </Body>
          ))}
        </div>
        <div role="img" aria-label={`Niveau de restriction chaque semaine en ${annee}`} style={styleGrille52}>
          {semaines.map(({ debut, niveau }) => (
            <div
              key={debut.toISOString()}
              title={`Semaine du ${debut.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' })} : ${LEGENDE[niveau].value}`}
              style={{ height: 36, borderRadius: 2, background: LEGENDE[niveau].color }}
            />
          ))}
        </div>
      </div>

      <LegendCompColor legends={LEGENDE} style={{ justifyContent: 'flex-start' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Body weight="bold">Ce que prévoient les règles à chaque niveau</Body>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, border: '1px solid var(--gris-medium)', borderRadius: 8 }}>
            <thead>
              <tr>
                <th scope="col" style={{ ...styleCellule, width: neige ? '14%' : '18%' }}>
                  <Body size="sm" weight="bold">Niveau</Body>
                </th>
                <th scope="col" style={{ ...styleCellule, width: neige ? '26%' : '41%' }}>
                  <Body size="sm" weight="bold">Arrosage des golfs</Body>
                </th>
                <th scope="col" style={{ ...styleCellule, width: neige ? '26%' : '41%' }}>
                  <Body size="sm" weight="bold">Piscines collectives (campings, hôtels, piscines publiques…)</Body>
                </th>
                {neige && (
                  <th scope="col" style={{ ...styleCellule, width: '34%' }}>
                    <Body size="sm" weight="bold">Neige de culture ({neige.precision})</Body>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {NIVEAUX.map((niveau, i) => {
                const style = i === NIVEAUX.length - 1 ? { ...styleCellule, borderBottom: 'none' } : styleCellule;
                return (
                  <tr key={niveau}>
                    <th scope="row" style={style}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 14, height: 14, borderRadius: 2, background: LEGENDE[i + 1].color, flex: '0 0 auto' }} />
                        <Body size="sm" htmlTag="span">{niveau}</Body>
                      </span>
                    </th>
                    <td style={style}>
                      <Body size="sm">{MESURES_GOLFS[i]}</Body>
                    </td>
                    <td style={style}>
                      <Body size="sm">{MESURES_PISCINES_COLLECTIVES[i]}</Body>
                    </td>
                    {neige && (
                      <td style={style}>
                        <Body size="sm">{neige.mesures[i]}</Body>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {aUneStation && !neige && (
          <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
            L’arrêté-cadre sécheresse de votre département ne prévoit pas de mesure pour la neige de culture.
          </Body>
        )}
        <Body size="sm" style={{ color: 'var(--gris-dark)' }}>
          Sources :{' '}
          <a href={URL_GUIDE_SECHERESSE} target="_blank" rel="noopener noreferrer">
            Guide de mise en œuvre des mesures de restriction des usages de l’eau en période de sécheresse, 2026, p. 19-20
          </a>{' '}
          (golfs, piscines)
          {neige && (
            <>
              {' ; '}
              <a href={neige.lien} target="_blank" rel="noopener noreferrer">
                {neige.source}
              </a>{' '}
              (neige de culture)
            </>
          )}
        </Body>
      </div>
    </div>
  );
};
