# Mancare de mancat — Recipes site (Astro + Tailwind)

A small Astro starter for a bilingual (Romanian/English) recipes site.

## Quick start

1. Install dependencies

   npm install

2. Run dev server

   npm run dev

3. Open your browser at http://localhost:3000/en/ or http://localhost:3000/ro/

## Structure

- `src/pages/[lang]/...` — language-prefixed routes (en, ro)
- `src/locales` — JSON translations
- `src/content/recipes/*.mdx` — MDX recipe files with localized frontmatter
- `src/content/recipes.ts` — recipe loader that imports MDX and exposes metadata
- `src/components` — `Layout` and `LanguageSwitcher` (switch saves preference to cookie + localStorage)

**Localization & behavior**
- The root `/` route now redirects to the user's preferred language using a cookie, then Accept-Language header, then **defaulting to Romanian (`ro`)**.
- The language switcher persists the user's choice in cookies and `localStorage` so future visits will prefer that language.

## Notes & next steps

- Add more locales, SEO meta, images, and richer recipe fields
- Consider localized slugs or i18n routing logic for production
- Use a CMS or MDX for content if you want editors to add recipes

Enjoy! 
