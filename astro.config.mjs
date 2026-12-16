import { defineConfig } from 'astro/config';

const pagesReview = process.env.AMORA_PAGES_REVIEW === '1';

export default defineConfig({
  output: 'static',
  ...(pagesReview && {
    site: 'https://gavottiguillermo.github.io',
    base: '/amora-eventos'
  })
});
