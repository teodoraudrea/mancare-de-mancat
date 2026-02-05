/// <reference types="astro/client" />
// Recipe loader: imports all MDX files from ./recipes and exposes a simple metadata shape and the MDX component.
// Each MDX's frontmatter should include localized fields (title_ro, title_en, description_ro, description_en, etc.).
export type Recipe = {
  slug: string;
  titles: { ro: string; en: string };
  description: { ro: string; en: string };
  ingredients: { ro: string[]; en: string[] };
  steps: { ro: string[]; en: string[] };
  // Category is a simple key used for filtering and labeling. Add translations in `src/locales/*.json`.
  category: string;
  // `component` is the compiled MDX component which can be rendered on the detail page.
  component?: any;
};

// Eagerly import MDX files so we can read frontmatter at build time.
const modules: Record<string, any> = import.meta.glob('./recipes/*.mdx', { eager: true });

export const recipes: Recipe[] = Object.values(modules).map((m: any) => {
  const fm = m.frontmatter || {};
  return {
    slug: fm.slug,
    titles: { ro: fm.title_ro, en: fm.title_en },
    description: { ro: fm.description_ro, en: fm.description_en },
    ingredients: { ro: fm.ingredients_ro || [], en: fm.ingredients_en || [] },
    steps: { ro: fm.steps_ro || [], en: fm.steps_en || [] },
    category: fm.category || 'uncategorized',
    component: m.default
  };
});
