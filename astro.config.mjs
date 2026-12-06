import { defineConfig } from 'astro/config';

// GitHub Pages setup. Replace YOUR-USERNAME with your GitHub username.
// If the repo is named YOUR-USERNAME.github.io, leave `base` commented out.
// If the repo has any other name (e.g. eightfold-site), uncomment `base` and use the repo name.
export default defineConfig({
  site: 'https://vojdanb.github.io',
  base: '/8foldsite',
  build: { inlineStylesheets: 'always', format: 'directory' },
});
