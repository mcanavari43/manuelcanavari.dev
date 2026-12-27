import type { Localized } from '../i18n/ui';

/**
 * Profile mode switch.
 * - `employee`: job-seeking positioning (current default).
 * - `founder`: business positioning (to be written later).
 */
export type ProfileMode = 'employee' | 'founder';

export const mode: ProfileMode = 'employee';

interface ProfileCopy {
  headline: Localized;
  bio: Localized;
}

const copy: Record<ProfileMode, ProfileCopy> = {
  employee: {
    headline: {
      // Job titles stay in English in every locale: it is what recruiters and ATS search for.
      es: 'Network & Infrastructure Engineer · Automation · Cloud',
      it: 'Network & Infrastructure Engineer · Automation · Cloud',
      en: 'Network & Infrastructure Engineer · Automation · Cloud',
    },
    bio: {
      es: 'Técnico de telecomunicaciones en un ISP italiano con más de 5 años en IT. Combino redes (fibra, routing y switching multivendor, VoIP) con desarrollo de software: construí una plataforma interna de 6 servicios web y una herramienta de escritorio que automatiza operaciones VoIP y opero una aplicación propia en producción sobre un VPS Linux con Docker, Nginx y CI/CD. Me oriento hacia la automatización de redes y la infraestructura cloud.',
      it: 'Tecnico di telecomunicazioni presso un ISP italiano con oltre 5 anni nel settore IT. Unisco le reti (fibra, routing e switching multivendor, VoIP) allo sviluppo software: ho realizzato una piattaforma interna di 6 servizi web e uno strumento desktop che automatizza le operazioni VoIP e gestisco un’applicazione personale in produzione su un VPS Linux con Docker, Nginx e CI/CD. Mi sto orientando verso l’automazione di rete e l’infrastruttura cloud.',
      en: 'Telecommunications technician at an Italian ISP with 5+ years in IT. I combine hands-on networking (fiber, multivendor routing and switching, VoIP) with software development: I built an internal tooling platform of 6 web services and a desktop tool that automates VoIP operations, and I run a personal production app on a self-managed Linux VPS with Docker, Nginx and CI/CD. Moving toward network automation and cloud infrastructure.',
    },
  },
  // Placeholder copy for the future business profile. Rewrite before switching modes.
  founder: {
    headline: {
      es: 'Fundador · Software para pequeñas empresas',
      it: 'Fondatore · Software per piccole imprese',
      en: 'Founder · Software for small businesses',
    },
    bio: {
      es: 'Texto de perfil fundador pendiente de redactar.',
      it: 'Testo del profilo fondatore da scrivere.',
      en: 'Founder profile text to be written.',
    },
  },
};

export const profile = {
  name: 'Manuel Ignacio Canavari',
  fullName: 'Manuel Ignacio Canavari',
  location: {
    es: 'Italia · En traslado a Madrid, España · Ciudadano de la UE',
    it: 'Italia · In trasferimento a Madrid, Spagna · Cittadino UE',
    en: 'Italy · Relocating to Madrid, Spain · EU citizen',
  } satisfies Localized,
  ...copy[mode],
};
