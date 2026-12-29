// Назви та описи сторінок: для вкладки браузера, пошуку та прев’ю посилань.
import { vacancies } from './content.js'
import { site } from './site.js'

const pages = {
  '/': {
    title: 'MARA — Батальйон безпілотних систем',
    description: 'Люди, технології та командна робота. Дізнайся про напрями батальйону безпілотних систем MARA і знайди свою роль.',
  },
  '/about': {
    title: 'Про нас — MARA',
    description: 'Місія, напрями та цінності MARA: інженерне мислення, відповідальність і сила команди.',
  },
  '/join': {
    title: 'Вакансії — MARA',
    description: 'Вакансії MARA з пошуком і фільтром за напрямом: обери роль, переглянь вимоги та умови.',
  },
  '/analytics': {
    title: 'Аналітика — MARA',
    description: 'Відкрита демонстраційна статистика підготовки: модулі навчання, динаміка та пояснення показників.',
  },
  '/blog': {
    title: 'Блог — MARA',
    description: 'Відеоархів про роботу безпілотних систем, соцмережі команди та збір на підтримку.',
  },
  '/partnership': {
    title: 'Партнерство — MARA',
    description: 'Як бізнес, громади та волонтери можуть підтримати MARA і стати партнерами.',
  },
  '/contact': {
    title: 'Контакти — MARA',
    description: 'Контакти MARA для кандидатів, партнерів і медіа.',
  },
  '/privacy': {
    title: 'Політика конфіденційності — MARA',
    description: 'Як демонстраційний сайт MARA поводиться з даними відвідувачів.',
  },
}

const notFound = {
  title: 'Сторінку не знайдено — MARA',
  description: pages['/'].description,
}

const vacancyPages = Object.fromEntries(vacancies.map((vacancy) => [
  `/join/${vacancy.slug}`,
  {
    title: `${vacancy.title} — вакансія MARA`,
    description: vacancy.summary,
    vacancy,
  },
]))

export const seoPages = { ...pages, ...vacancyPages }

export const getSeo = (path) => seoPages[path] ?? notFound

export { site }
