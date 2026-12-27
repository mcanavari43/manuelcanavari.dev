import type { Localized } from '../i18n/ui';

/** A skill is either a proper noun (same in every locale) or a translated term. */
export type Skill = string | Localized;

export interface SkillGroup {
  id: string;
  label: Localized;
  items: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'networking',
    label: { es: 'Redes', it: 'Reti', en: 'Networking' },
    items: [
      { es: 'Routing y switching', it: 'Routing e switching', en: 'Routing and switching' },
      'Cisco',
      'MikroTik',
      'Huawei',
      'HP',
      { es: 'Fusión de fibra óptica', it: 'Giunzione fibra ottica', en: 'Fiber optic splicing' },
      'VoIP',
      'VPN',
      'ZeroTier',
    ],
  },
  {
    id: 'systems',
    label: { es: 'Sistemas', it: 'Sistemi', en: 'Systems' },
    items: [
      'Linux',
      'Docker',
      'Docker Compose',
      'Nginx',
      'TLS',
      { es: 'Administración de VPS', it: 'Amministrazione VPS', en: 'VPS administration' },
    ],
  },
  {
    id: 'cicd',
    label: { es: 'CI/CD', it: 'CI/CD', en: 'CI/CD' },
    items: ['GitHub Actions', { es: 'Entornos de staging', it: 'Ambienti di staging', en: 'Staging environments' }],
  },
  {
    id: 'development',
    label: { es: 'Desarrollo', it: 'Sviluppo', en: 'Development' },
    items: [
      'Java',
      'Spring Boot',
      'Angular',
      'Thymeleaf',
      'REST APIs',
      { es: 'Integración de APIs', it: 'Integrazione API', en: 'API integration' },
    ],
  },
  {
    id: 'data',
    label: { es: 'Datos', it: 'Dati', en: 'Data' },
    items: ['PostgreSQL', 'MongoDB', 'Flyway'],
  },
  {
    id: 'testing',
    label: { es: 'Testing', it: 'Testing', en: 'Testing' },
    items: [
      'JUnit 5',
      { es: 'Tests parametrizados', it: 'Test parametrizzati', en: 'Parameterized tests' },
      'Testcontainers',
      'Playwright',
    ],
  },
  {
    id: 'cloud',
    label: { es: 'Cloud', it: 'Cloud', en: 'Cloud' },
    items: [{ es: 'AWS IAM (básico)', it: 'AWS IAM (base)', en: 'AWS IAM (basic)' }],
  },
  {
    id: 'learning',
    label: { es: 'Aprendiendo ahora', it: 'In apprendimento', en: 'Learning now' },
    items: ['Terraform', { es: 'Redes en AWS', it: 'Networking AWS', en: 'AWS networking' }],
  },
];
