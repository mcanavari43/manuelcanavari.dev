import type { Localized } from '../i18n/ui';

export interface Experience {
  id: string;
  role: Localized;
  company: string;
  companyNote?: Localized;
  /** `YYYY-MM` */
  start: string;
  /** `YYYY-MM`, or `null` for a current role. */
  end: string | null;
  highlights: Localized<string[]>;
  stack?: string[];
}

export const experience: Experience[] = [
  {
    id: 'alida',
    role: {
      es: 'Técnico de Telecomunicaciones (Redes y VoIP)',
      it: 'Tecnico di Telecomunicazioni (Reti e VoIP)',
      en: 'Telecommunications Technician (Networks & VoIP)',
    },
    company: 'Alida',
    companyNote: { es: 'ISP italiano', it: 'ISP italiano', en: 'Italian ISP' },
    start: '2024-01',
    end: null,
    highlights: {
      es: [
        'Diseño, despliegue y configuración de redes de clientes desde cero con equipos Cisco, MikroTik, Huawei y HP.',
        'Trabajo de campo: fusión de fibra óptica e instalaciones in situ.',
        'Plataforma interna de 6 servicios web y una herramienta de escritorio para operaciones VoIP, integrada con el CRM vía API REST (Python/FastAPI, Node.js, Linux).',
        'Generación automática de fichas de aprovisionamiento VoIP: -80% de tiempo de preparación (~10 a ~2 min por cliente), sustituyendo un proceso en papel.',
      ],
      it: [
        'Progettazione, realizzazione e configurazione di reti clienti da zero su apparati Cisco, MikroTik, Huawei e HP.',
        'Attività sul campo: giunzione di fibra ottica e installazioni presso il cliente.',
        'Piattaforma interna di 6 servizi web e uno strumento desktop per le operazioni VoIP, integrata con il CRM tramite API REST (Python/FastAPI, Node.js, Linux).',
        'Generazione automatica delle schede di provisioning VoIP: -80% del tempo di preparazione (da ~10 a ~2 min per cliente), al posto di un processo cartaceo.',
      ],
      en: [
        'Designed, built and configured client networks from scratch on Cisco, MikroTik, Huawei and HP equipment.',
        'Field work including fiber optic splicing and on-site installations.',
        'Built an internal platform of 6 web services and a desktop tool for VoIP operations, integrated with the company CRM via REST API (Python/FastAPI, Node.js, Linux).',
        'Auto-generated VoIP provisioning sheets: -80% preparation time (~10 to ~2 min per client), replacing a paper-based process.',
      ],
    },
  },
  {
    id: 'be-better',
    role: { es: 'Desarrollador', it: 'Sviluppatore', en: 'Developer' },
    company: 'be-better',
    companyNote: {
      es: 'SaaS para nutricionistas',
      it: 'SaaS per nutrizionisti',
      en: 'SaaS for nutritionists',
    },
    start: '2025-12',
    end: null,
    highlights: {
      es: [
        'Panel configurable de autorregistro de pacientes con notificación por correo.',
        'Reglas de negocio y validación de métricas de salud coherentes entre frontend y backend.',
        'Tests unitarios, de integración y parametrizados con JUnit 5.',
      ],
      it: [
        'Pannello configurabile di auto-registrazione dei pazienti con notifica via email.',
        'Regole di business e validazione delle metriche di salute coerenti tra frontend e backend.',
        'Test unitari, di integrazione e parametrizzati con JUnit 5.',
      ],
      en: [
        'Configurable patient self-reporting panel with email notifications.',
        'Business rules and validation for health metrics, consistent between frontend and backend.',
        'Unit, integration and parameterized tests with JUnit 5.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Angular', 'MongoDB'],
  },
  {
    id: 'frimsa',
    role: {
      es: 'Técnico de Soporte IT',
      it: 'Tecnico di Supporto IT',
      en: 'IT Support Technician',
    },
    company: 'Frimsa S.A.',
    companyNote: { es: 'Argentina', it: 'Argentina', en: 'Argentina' },
    start: '2019-10',
    end: '2022-03',
    highlights: {
      es: [
        'Soporte IT in situ en una planta industrial de frío: equipos Windows, ordenadores industriales y lectores de códigos de barras.',
        'Mantenimiento y reparación de impresoras industriales Zebra.',
        'Instalación y mantenimiento de CCTV y cableado estructurado (RJ45).',
      ],
      it: [
        'Supporto IT on-site in uno stabilimento industriale di celle frigorifere: postazioni Windows, computer industriali e lettori di codici a barre.',
        'Manutenzione e riparazione di stampanti industriali Zebra.',
        'Installazione e manutenzione di impianti TVCC e cablaggio strutturato (RJ45).',
      ],
      en: [
        'On-site IT support in an industrial cold-storage facility: Windows endpoints, rugged computers and barcode scanners.',
        'Maintained and repaired Zebra industrial printers.',
        'Installed and maintained CCTV systems and structured cabling (RJ45).',
      ],
    },
  },
];
