import type { Localized } from '../i18n/ui';

/** A soft skill is never a bare adjective: each one carries a short piece of evidence. */
export interface SoftSkill {
  id: string;
  title: Localized;
  evidence: Localized;
}

export const softSkills: SoftSkill[] = [
  {
    id: 'process-improvement',
    title: {
      es: 'Detectar problemas y mejorar procesos',
      it: 'Individuare problemi e migliorare i processi',
      en: 'Spotting problems and improving processes',
    },
    evidence: {
      es: 'Vi que las hojas de configuración se hacían a mano y las automaticé (-80% de tiempo).',
      it: 'Ho notato che le schede di configurazione si compilavano a mano e le ho automatizzate (-80% di tempo).',
      en: 'Noticed config sheets were handwritten and automated them (-80% time).',
    },
  },
  {
    id: 'self-directed-learning',
    title: { es: 'Aprendizaje autónomo', it: 'Apprendimento autonomo', en: 'Self-directed learning' },
    evidence: {
      es: 'Aprendí a programar por mi cuenta y entendí un código desconocido escribiendo tests primero.',
      it: 'Ho imparato a programmare da autodidatta e ho capito un codice sconosciuto scrivendo prima i test.',
      en: 'Taught myself to code; learned an unfamiliar codebase by writing tests first.',
    },
  },
  {
    id: 'documentation',
    title: {
      es: 'Documentar y compartir conocimiento',
      it: 'Documentare e condividere conoscenza',
      en: 'Documenting and sharing knowledge',
    },
    evidence: {
      es: 'Creé la base de conocimiento de guías y la ayuda integrada de cada servicio.',
      it: 'Ho creato la knowledge base di guide e l’aiuto integrato di ogni servizio.',
      en: 'Built the guides knowledge base and in-app help for every service.',
    },
  },
  {
    id: 'remote-teamwork',
    title: { es: 'Trabajo en equipo remoto', it: 'Lavoro di squadra da remoto', en: 'Remote teamwork' },
    evidence: {
      es: 'Equipo de 5 desarrolladores en be-better.',
      it: 'Team di 5 sviluppatori in be-better.',
      en: '5-developer team at be-better.',
    },
  },
  {
    id: 'customer-focus',
    title: { es: 'Orientación al cliente', it: 'Orientamento al cliente', en: 'Customer focus' },
    evidence: {
      es: 'Guías para clientes, instalaciones in situ y soporte.',
      it: 'Guide per i clienti, installazioni in sede e assistenza.',
      en: 'Client-facing guides, on-site installations and support.',
    },
  },
  {
    id: 'multilingual',
    title: { es: 'Comunicación multilingüe', it: 'Comunicazione multilingue', en: 'Multilingual communication' },
    evidence: {
      es: 'Trabajo en italiano a diario, español nativo y leo inglés técnico.',
      it: 'Lavoro in italiano ogni giorno, spagnolo madrelingua e leggo inglese tecnico.',
      en: 'Work in Italian daily, native Spanish, read technical English.',
    },
  },
  {
    id: 'ownership',
    title: { es: 'Responsabilidad de punta a punta', it: 'Responsabilità end-to-end', en: 'End-to-end ownership' },
    evidence: {
      es: 'Mis Finanzas: diseñada, desarrollada, desplegada y operada en solitario.',
      it: 'Mis Finanzas: progettata, sviluppata, distribuita e gestita da solo.',
      en: 'Mis Finanzas: designed, built, deployed and operated alone.',
    },
  },
  {
    id: 'versatility',
    title: {
      es: 'Versatilidad entre campo y oficina',
      it: 'Versatilità tra campo e ufficio',
      en: 'Field and office versatility',
    },
    evidence: {
      es: 'De la fusión de fibra óptica a escribir microservicios.',
      it: 'Dalla giunzione della fibra ottica alla scrittura di microservizi.',
      en: 'From fiber splicing to writing microservices.',
    },
  },
];
