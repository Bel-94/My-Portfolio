
# Belinda Ntinyari — Angular Portfolio Starter

A responsive, single-page Angular portfolio starter for a Cloud & DevOps Engineer, AWS Community Builder, and Cloud Trainer.

## Stack
- Angular standalone components
- TypeScript
- SCSS with CSS custom properties
- No backend, database, or authentication
- Prepared for deployment to AWS Amplify

## Requirements
- Node.js LTS (use the version supported by your installed Angular CLI)
- npm
- Angular CLI

## Run locally

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

## Build

```bash
npm run build
```

The production build is written to `dist/`.

## Project structure

```text
src/
  app/
    components/
      about/
      contact/
      hero/
      navbar/
      projects/
      speaking/
      training/
    data/
      portfolio-content.ts
    app.component.ts
    app.component.html
    app.component.scss
  assets/
  index.html
  main.ts
  styles.scss
```

## Personalise before publishing
1. Add your preferred headshot as `src/assets/belinda-profile.jpg` and keep the existing image path in the About component, or change it.
2. Review every project description and external link.
3. Add video thumbnails if you have custom thumbnails; the training cards currently use CSS placeholders.
4. Add your final Cloud & DevOps CV and Cloud Training CV as downloadable assets if you want both available. The hero currently links to `assets/belinda-cloud-devops-cv.pdf`; add that file or change the link.
5. Confirm whether you want your phone number public. It is intentionally not displayed.
6. Replace the social links only if your public profile URLs change.

## Theme behaviour
The theme toggle switches between dark and light themes. The user's choice is saved in `localStorage`. On first visit, the app follows the operating-system colour preference.

## AWS Amplify deployment
1. Push this project to GitHub.
2. In AWS Amplify, choose **New app → Host web app** and connect the repository.
3. For a standard Angular CLI build, use:
   - Build command: `npm run build`
   - Output directory: `dist/belinda-portfolio/browser` for Angular application builder output (if your generated build path differs, use the folder containing `index.html`).
4. Add a rewrite rule so client-side routes resolve to `index.html` if you later add routes.
5. Deploy and test the published site on desktop and mobile.

This starter is a portfolio front end only. It does not provision AWS infrastructure.
