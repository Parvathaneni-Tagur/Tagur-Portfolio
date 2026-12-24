# Parvathaneni Tagur’s portfolio

A responsive Angular portfolio for enterprise web and mobile work. It uses standalone components, plain CSS and the original résumé PDF.

## Local development

Use Node 24.15 or later in the 24.x series. Run `npm ci`, then `npm start`. Open http://localhost:4200.

## Updating the portfolio

- In VS Code, replace `public/tagur-monochrome.jpg` with your new JPEG to update the header and Get in touch portraits. Replace `public/Parvathaneni_Tagur_Resume.pdf` to update the résumé download. Keep the filenames and refresh the local preview.
- Edit `src/app/portfolio.ts` for project contributions, roles, skills, education and contact details.
- Edit `src/app/app.html` for the page layout and hero display name, `site-header.ts` for navigation and branding, and `project-card.ts` for project presentation.
- Edit CSS in `src/base.css` and `src/layout.css` for layout and `src/themes.css` for palettes and artwork styling.
- The color theme is saved by `src/app/appearance.ts`.
- Page metadata lives in `src/index.html`.

## GitHub Pages

Select **Settings → Pages → Source → GitHub Actions** in this repository. Push to `main` or run **Deploy Angular portfolio** from Actions. The workflow installs locked dependencies, runs `npm run build:pages` and publishes `dist/tagur-portfolio/browser`.

The Pages build uses the base path `/Tagur-Portfolio/`. Update the build script in `package.json` if the repository is renamed. Target URL: https://parvathaneni-tagur.github.io/Tagur-Portfolio/
