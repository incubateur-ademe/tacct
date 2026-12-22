import { CRITERION_ICONS } from '@/components/tacctoscope/shared/criterionIcons';
import { Body, H4 } from '@/design-system/base/Textes';
import { couleursPrincipales } from '@/design-system/couleurs';
import type { ResultatCarte } from '@/lib/queries/metabase/types';
import { isAnswerValue } from '@/lib/tacctoscope/answers';
import { CRITERIA } from '@/lib/tacctoscope/content/criteria';
import { SCALE_OPTIONS, UNKNOWN_OPTION } from '@/lib/tacctoscope/content/options';
import { buildQuestionKey } from '@/lib/tacctoscope/keys';
import type { AnswerValue, Option } from '@/lib/tacctoscope/types';
import Image from 'next/image';
import { versNombre } from '../formatage';
import styles from '../metabase.module.scss';

const TEXTE = '#3D3D3D';
const OPTIONS = [...SCALE_OPTIONS, UNKNOWN_OPTION];

type Comptes = Map<AnswerValue, number>;

const compter = (resultat: ResultatCarte): Map<string, Comptes> => {
  const parQuestion = new Map<string, Comptes>();
  for (const ligne of resultat.lignes) {
    const valeur = String(ligne.valeur);
    if (!isAnswerValue(valeur)) continue;
    const cle = String(ligne.cle);
    const comptes = parQuestion.get(cle) ?? new Map<AnswerValue, number>();
    comptes.set(valeur, versNombre(ligne.nb));
    parQuestion.set(cle, comptes);
  }
  return parQuestion;
};

const Choix = ({ option, part, maximum }: { option: Option; part: number | null; maximum: boolean }) => (
  <li className={`${styles.repartitionChoix} ${maximum ? styles.repartitionChoixMax : ''}`}>
    <span className={styles.repartitionPart}>
      <Body htmlTag="span" size="sm" weight={maximum ? 'bold' : 'regular'} color={maximum ? '#FFFFFF' : TEXTE}>
        {part === null ? '—' : `${part}%`}
      </Body>
    </span>
    <Body htmlTag="span" size="sm" weight="medium" color={TEXTE}>
      {option.label}
    </Body>
    <span className={styles.repartitionPuce} aria-hidden="true" />
  </li>
);

const Question = ({ numero, libelle, comptes }: { numero: string; libelle: string; comptes?: Comptes }) => {
  const nombre = (option: Option) => comptes?.get(option.value) ?? 0;
  const total = OPTIONS.reduce((somme, option) => somme + nombre(option), 0);
  const plusHaut = Math.max(...OPTIONS.map(nombre));
  const choix = (option: Option) => (
    <Choix
      key={option.value}
      option={option}
      part={total > 0 ? Math.round((100 * nombre(option)) / total) : null}
      maximum={total > 0 && nombre(option) === plusHaut}
    />
  );

  return (
    <article className={styles.repartitionQuestion}>
      <div className={styles.repartitionIntitule}>
        <Body htmlTag="span" size="sm" weight="bold" color={couleursPrincipales.vert}>
          {numero}
        </Body>
        <Body htmlTag="span" size="sm" weight="bold" color={TEXTE}>
          {libelle}
        </Body>
      </div>
      <div className={styles.repartitionEchelle}>
        <Body htmlTag="span" size="xs" color={TEXTE}>
          Pas du tout
        </Body>
        <ul className={styles.repartitionPas}>{SCALE_OPTIONS.map(choix)}</ul>
        <Body htmlTag="span" size="xs" color={TEXTE}>
          Tout à fait
        </Body>
        <span className={styles.repartitionSeparateur} aria-hidden="true" />
        <ul className={styles.repartitionInconnu}>{choix(UNKNOWN_OPTION)}</ul>
      </div>
    </article>
  );
};

export const RepartitionReponses = ({ resultat }: { resultat: ResultatCarte }) => {
  const parQuestion = compter(resultat);
  return (
    <div className={styles.repartition}>
      {CRITERIA.map((critere) => (
        <div key={critere.slug} className={styles.repartitionCritere}>
          <div className={styles.repartitionCritereTitre}>
            <Image src={CRITERION_ICONS[critere.slug]} alt="" width={40} height={40} />
            <H4 color={couleursPrincipales.vert} style={{ margin: 0, fontSize: '1.5rem', lineHeight: '2rem', letterSpacing: 'normal' }}>
              {critere.title}
            </H4>
          </div>
          {critere.questions.map((question) => (
            <Question
              key={question.id}
              numero={question.id.toUpperCase()}
              libelle={question.label}
              comptes={parQuestion.get(buildQuestionKey(critere.slug, question.id))}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
