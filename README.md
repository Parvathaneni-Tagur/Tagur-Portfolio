# Parvathaneni Tagur’s portfolio

A responsive Angular portfolio for enterprise web and mobile work. It uses standalone components, plain CSS and the original résumé PDF.

## Local development

Use Node 24.15 or later in the 24.x series. Run `npm ci`, then `npm start`. Open http://localhost:4200.

## GitHub Pages

Select **Settings → Pages → Source → GitHub Actions** in this repository. Push to `main` or run **Deploy Angular portfolio** from Actions. The workflow installs locked dependencies, runs `npm run build:pages` and publishes `dist/tagur-portfolio/browser`.

The Pages build uses the base path `/Tagur-Portfolio/`. Update the build script in `package.json` if the repository is renamed. Target URL: https://parvathaneni-tagur.github.io/Tagur-Portfolio/
