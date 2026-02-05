// Supported locales for the site. Order is not relevant but helpful for enums.
export const SUPPORTED_LOCALES = ['en', 'ro'];

// Default locale for new visitors. We set Romanian ('ro') as requested.
export const defaultLocale = 'ro';

/**
 * Safely load the locale messages JSON for the requested language.
 * Falls back to `defaultLocale` when the requested language isn't supported.
 */
export async function loadMessages(lang: string) {
  if (!SUPPORTED_LOCALES.includes(lang)) lang = defaultLocale;
  const module = await import(`../locales/${lang}.json`);
  return module.default;
}

/**
 * Parse an Accept-Language header and return the best match from supported locales.
 * Basic implementation: check for 'ro' then 'en'.
 */
export function pickLocaleFromAcceptLanguage(header = ''): string {
  if (!header) return defaultLocale;
  const parts = header.split(',').map((p) => p.trim().toLowerCase());
  // Check for explicit 'ro' or 'ro-..'
  if (parts.some((p) => p.startsWith('ro'))) return 'ro';
  if (parts.some((p) => p.startsWith('en'))) return 'en';
  return defaultLocale;
}

/**
 * Simple cookie parser for server-side requests. Returns an object of keys -> values.
 */
export function parseCookies(cookieHeader = ''): Record<string, string> {
  return cookieHeader.split(';').map((c) => c.trim()).filter(Boolean).reduce((acc, cur) => {
    const [k, ...rest] = cur.split('=');
    acc[k] = rest.join('=');
    return acc;
  }, {} as Record<string, string>);
}
