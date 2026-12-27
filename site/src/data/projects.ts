import type { Localized } from '../i18n/ui';

export interface Project {
  id: string;
  title: Localized;
  context: Localized;
  summary: Localized;
  highlights: Localized<string[]>;
  stack: string[];
  url?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    id: 'mis-finanzas',
    title: { es: 'Mis Finanzas', it: 'Mis Finanzas', en: 'Mis Finanzas' },
    context: {
      es: 'Producto personal · beta gratuita · en producción',
      it: 'Prodotto personale · beta gratuita · in produzione',
      en: 'Personal product · free beta · in production',
    },
    summary: {
      es: 'Aplicación web de finanzas personales (ES/IT) desplegada y operada de extremo a extremo en un VPS propio.',
      it: 'Applicazione web di finanza personale (ES/IT) distribuita e gestita end-to-end su un VPS personale.',
      en: 'Personal finance web app (ES/IT), deployed and operated end to end on a self-managed VPS.',
    },
    highlights: {
      es: [
        'Docker multi-stage sin root y con sistema de archivos de solo lectura; base de datos en red interna; Nginx con TLS y rate limiting.',
        'CI/CD con GitHub Actions: tests, imagen a GHCR, despliegue en staging, E2E con Playwright y despliegue manual a producción.',
        'Seguridad: BCrypt, limitación de intentos de login, claves de API cifradas con AES-256-GCM, CSRF, exportación y borrado RGPD.',
        '~2.190 tests automatizados (JUnit 5, Testcontainers, ArchUnit) más E2E con Playwright.',
      ],
      it: [
        'Docker multi-stage non-root con filesystem in sola lettura; database su rete interna; Nginx con TLS e rate limiting.',
        'CI/CD con GitHub Actions: test, immagine su GHCR, deploy in staging, E2E con Playwright e deploy manuale in produzione.',
        'Sicurezza: BCrypt, limitazione dei tentativi di login, chiavi API cifrate con AES-256-GCM, CSRF, export e cancellazione GDPR.',
        '~2.190 test automatizzati (JUnit 5, Testcontainers, ArchUnit) più E2E con Playwright.',
      ],
      en: [
        'Multi-stage, non-root Docker image with a read-only filesystem; database on an internal-only network; Nginx with TLS and rate limiting.',
        'CI/CD with GitHub Actions: tests, image to GHCR, staging deploy, Playwright E2E, manual production deploy.',
        'Security: BCrypt, login throttling, AI API keys encrypted with AES-256-GCM, CSRF, GDPR export and delete.',
        '~2,190 automated tests (JUnit 5, Testcontainers, ArchUnit) plus Playwright E2E.',
      ],
    },
    stack: ['Java 22', 'Spring Boot 3.5', 'Thymeleaf', 'PostgreSQL 16', 'Flyway', 'Docker', 'Nginx', 'GitHub Actions'],
    url: 'https://finanzas.omnigestion.app',
    repo: 'https://github.com/mcanavari43/mis-finanzas',
  },
  {
    id: 'alida-platform',
    title: { es: 'Plataforma interna VoIP', it: 'Piattaforma interna VoIP', en: 'Internal VoIP tooling platform' },
    context: {
      es: 'Alida · herramienta interna',
      it: 'Alida · strumento interno',
      en: 'Alida · internal tooling',
    },
    summary: {
      es: 'Plataforma de 6 servicios web y una herramienta de escritorio que automatiza operaciones VoIP, integrada con el CRM de la empresa vía API.',
      it: 'Piattaforma di 6 servizi web e uno strumento desktop che automatizza le operazioni VoIP, integrata con il CRM aziendale tramite API.',
      en: 'Platform of 6 web services and a desktop tool that automates VoIP operations, integrated with the company CRM via API.',
    },
    highlights: {
      es: [
        'Fichas de aprovisionamiento por dispositivo generadas desde el contrato, con seguimiento por dirección MAC: -80% de tiempo.',
        'Desvío de llamadas programado con seguimiento de estado (programado, activo, finalizado).',
        'Automatización documental de Markdown a papel con membrete corporativo, con exportación DOCX/PDF.',
        'Visor de logs de auditoría y base de conocimiento con ayuda integrada en cada servicio.',
      ],
      it: [
        'Schede di provisioning per dispositivo generate dal contratto, tracciate per indirizzo MAC: -80% di tempo.',
        'Inoltro di chiamata programmato con tracciamento dello stato (programmato, attivo, terminato).',
        'Automazione documentale da Markdown a carta intestata aziendale, con export DOCX/PDF.',
        'Visualizzatore dei log di audit e knowledge base con guida integrata in ogni servizio.',
      ],
      en: [
        'Per-device provisioning sheets generated from the client contract, tracked by MAC address: -80% preparation time.',
        'Scheduled call forwarding with state tracking (scheduled, active, finished).',
        'Document automation from Markdown to branded company letterhead, with DOCX/PDF export.',
        'Audit log viewer and knowledge base with in-app help for every service.',
      ],
    },
    stack: ['Python', 'FastAPI', 'Node.js', 'SQLite', 'Linux', 'CRM API'],
  },
  {
    id: 'be-better',
    title: { es: 'be-better', it: 'be-better', en: 'be-better' },
    context: {
      es: 'Contribuciones en equipo · SaaS para nutricionistas',
      it: 'Contributi in team · SaaS per nutrizionisti',
      en: 'Team contributions · SaaS for nutritionists',
    },
    summary: {
      es: 'Trabajo en un equipo de 5 desarrolladores sobre una plataforma SaaS en producción.',
      it: 'Lavoro in un team di 5 sviluppatori su una piattaforma SaaS in produzione.',
      en: 'Work in a team of 5 developers on a production SaaS platform.',
    },
    highlights: {
      es: [
        'Panel de autorregistro donde el profesional elige qué métricas pedir y el paciente las envía.',
        'Validación de métricas de salud (ventanas de tiempo, rangos mín./máx., enums Java) coherente en frontend y backend.',
        'Implementación de borrado lógico (soft delete).',
        'Tests como punto de entrada para aprender el código: unitarios, de integración y parametrizados.',
      ],
      it: [
        'Pannello di auto-registrazione in cui il professionista sceglie quali metriche richiedere e il paziente le invia.',
        'Validazione delle metriche di salute (finestre temporali, intervalli min/max, enum Java) coerente tra frontend e backend.',
        'Implementazione della cancellazione logica (soft delete).',
        'I test come punto di partenza per imparare il codice: unitari, di integrazione e parametrizzati.',
      ],
      en: [
        'Self-reporting panel where the professional chooses which metrics to request and the patient submits them.',
        'Health metric validation (time windows, min/max ranges, Java enums) kept consistent across frontend and backend.',
        'Implemented soft delete.',
        'Started by writing tests to learn the codebase: unit, integration and parameterized.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Angular', 'MongoDB', 'JUnit 5'],
  },
];
