'use client';

import { Body } from '@/design-system/base/Textes';
import useWindowDimensions from '@/hooks/windowDimensions';
import { ChangeEvent, KeyboardEvent, ReactNode, useId } from 'react';
import { COULEURS } from './couleurs';
import styles from './questionnaire.module.scss';

interface Props {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (valeur: string) => void;
  type?: 'text' | 'email' | 'password';
  erreur?: string;
  icone?: ReactNode;
  autoFocus?: boolean;
  autoComplete?: string;
  multiligneMobile?: boolean;
}

export const ChampTexte = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  erreur,
  icone,
  autoFocus = false,
  autoComplete,
  multiligneMobile = false
}: Props) => {
  const id = useId();
  const idErreur = `${id}-erreur`;
  const { width } = useWindowDimensions();
  const multiligne = multiligneMobile && width !== undefined && width <= 620;

  const classeSaisie = `${styles.champSaisie} ${icone ? styles.champSaisieAvecIcone : ''} ${
    erreur ? styles.champSaisieErreur : ''
  }`;
  const attributsCommuns = {
    id,
    placeholder,
    value,
    autoFocus,
    autoComplete,
    'aria-invalid': !!erreur,
    'aria-describedby': erreur ? idErreur : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(event.target.value)
  };

  return (
    <div className={styles.champ}>
      <label htmlFor={id}>
        <Body htmlTag="span" weight="medium" color={COULEURS.texteTitre}>
          {label}
        </Body>
      </label>
      <div className={styles.champWrapper}>
        {icone && (
          <span className={styles.champIcone} aria-hidden="true">
            {icone}
          </span>
        )}
        {multiligne ? (
          <textarea
            {...attributsCommuns}
            rows={2}
            className={`${classeSaisie} ${styles.champSaisieMultiligne}`}
            onKeyDown={(event: KeyboardEvent<HTMLTextAreaElement>) => {
              if (event.key === 'Enter') event.preventDefault();
            }}
          />
        ) : (
          <input {...attributsCommuns} type={type} className={classeSaisie} />
        )}
      </div>
      {erreur && (
        <div id={idErreur} role="alert">
          <Body size="sm" color={COULEURS.texteErreur}>
            {erreur}
          </Body>
        </div>
      )}
    </div>
  );
};
