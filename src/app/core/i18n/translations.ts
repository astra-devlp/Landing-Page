import { AppCopy, Lang } from './i18n.models';
import { SHELL_COPY } from './copy/shell';
import { HERO_COPY } from './copy/hero';
import { SERVICES_COPY } from './copy/services';
import { IA_COPY } from './copy/ia';
import { SHOWCASE_COPY } from './copy/showcase';
import { COMPANY_COPY } from './copy/company';
import { PROJECTS_COPY } from './copy/projects';
import { FAQ_COPY } from './copy/faq';
import { CONTACT_COPY } from './copy/contact';
import { QUIZ_COPY } from './copy/quiz';
import { SERVICE_PAGES_COPY } from './copy/service-pages';
import { FOOTER_COPY } from './copy/footer';

/**
 * Every UI text, per language. The texts live in ./copy, one file per section of the site with the three
 * languages side by side; the spread order below keeps the keys in the order of the page.
 */
function copyFor(lang: Lang): AppCopy {
  return {
    ...SHELL_COPY[lang],
    ...HERO_COPY[lang],
    ...SERVICES_COPY[lang],
    ...IA_COPY[lang],
    ...SHOWCASE_COPY[lang],
    ...COMPANY_COPY[lang],
    ...PROJECTS_COPY[lang],
    ...FAQ_COPY[lang],
    ...CONTACT_COPY[lang],
    ...QUIZ_COPY[lang],
    ...SERVICE_PAGES_COPY[lang],
    ...FOOTER_COPY[lang],
  };
}

export const TRANSLATIONS: Record<Lang, AppCopy> = {
  es: copyFor('es'),
  en: copyFor('en'),
  pt: copyFor('pt'),
};
