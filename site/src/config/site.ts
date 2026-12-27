/**
 * Site-wide settings and contact data.
 * Values starting with `TODO` are placeholders: the contact section renders
 * them highlighted so they cannot go live unnoticed.
 */

export const site = {
  url: 'https://manuelcanavari.dev',
  contact: {
    // Forwards to the personal Gmail (Namecheap email forwarding).
    email: 'hola@manuelcanavari.dev',
    linkedin: 'https://www.linkedin.com/in/manuel-canavari',
    github: 'mcanavari43',
  },
} as const;

/**
 * Public one-page ATS CV for a locale. Built by cv/build/build_cvs.py into public/cv/.
 * The public variant never includes the phone number.
 */
export function cvHref(locale: string): string {
  return `/cv/manuel-canavari-cv-${locale}.pdf`;
}

/** True when a config value is still a placeholder. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith('TODO');
}
