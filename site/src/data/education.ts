import type { Localized } from '../i18n/ui';

export interface Education {
  id: string;
  title: Localized;
  institution: string;
  /** `YYYY-MM` */
  start: string;
  /** `YYYY-MM` */
  end: string;
}

export const education: Education[] = [
  {
    id: 'systems-analyst',
    title: { es: 'Analista de Sistemas', it: 'Analista di Sistemi', en: 'Systems Analyst' },
    institution: 'Escuela Da Vinci, Buenos Aires',
    start: '2022-03',
    end: '2026-12',
  },
  {
    id: 'henry',
    title: {
      es: 'Bootcamp de Desarrollo Web Full Stack',
      it: 'Bootcamp di Sviluppo Web Full Stack',
      en: 'Full Stack Web Development bootcamp',
    },
    institution: 'Henry',
    start: '2022-07',
    end: '2022-10',
  },
];

export interface Language {
  id: string;
  name: Localized;
  level: Localized;
}

export const languages: Language[] = [
  {
    id: 'es',
    name: { es: 'Español', it: 'Spagnolo', en: 'Spanish' },
    level: { es: 'Nativo', it: 'Madrelingua', en: 'Native' },
  },
  {
    id: 'it',
    name: { es: 'Italiano', it: 'Italiano', en: 'Italian' },
    level: {
      es: 'C1 · uso profesional diario',
      it: 'C1 · uso professionale quotidiano',
      en: 'C1 · daily professional use',
    },
  },
  {
    id: 'en',
    name: { es: 'Inglés', it: 'Inglese', en: 'English' },
    level: {
      es: 'A2 · buena comprensión de lectura técnica',
      it: 'A2 · buona comprensione di testi tecnici',
      en: 'A2 · good technical reading comprehension',
    },
  },
];
