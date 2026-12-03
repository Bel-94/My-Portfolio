# Belinda Ntinyari | Portfolio

A responsive, single-page portfolio for a Cloud & DevOps Engineer, AWS Community Builder, and Cloud Trainer. Built with Angular 20 standalone components, deployed to AWS Amplify.

**Live sections:** Hero, Projects, About, Cloud Training, Speaking & Community, Contact.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Content Data](#content-data)
- [Theming](#theming)
- [Personalisation Checklist](#personalisation-checklist)
- [AWS Amplify Deployment](#aws-amplify-deployment)
- [Build Configuration](#build-configuration)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular 20 (standalone components) |
| Language | TypeScript 5.8 |
| Styling | SCSS with CSS custom properties |
| Fonts | Manrope (UI), DM Mono (accents) via Google Fonts |
| Build tool | Angular application builder (`@angular/build`) |
| Hosting | AWS Amplify |

No backend, database, authentication, or third-party UI library is used. All content is managed through a single TypeScript data file.

---

## Prerequisites

- Node.js LTS (v20 or later recommended)
- npm (bundled with Node.js)
- Angular CLI v20

```bash
npm install -g @angular/cli
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Bel-94/belinda-portfolio.git
cd belinda-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Open `http://localhost:4200` in your browser. The app reloads automatically on file changes.

---

## Project Structure

```text
belinda-portfolio/
├── public/
│   ├── assets/
│   │   ├── Belinda_Ntinyari_DevOps_Resume_October.pdf
│   │   └── linkedin profile.jpg
│   └── _redirects                  # SPA fallback rule for Amplify
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── about/              # About section with credentials
│   │   │   ├── contact/            # Contact section with social links
│   │   │   ├── hero/               # Landing hero with CTA and portrait
│   │   │   ├── navbar/             # Sticky nav with theme toggle and mobile menu
│   │   │   ├── projects/           # Project cards rendered from data
│   │   │   ├── speaking/           # Speaking engagements and community work
│   │   │   └── training/           # Training video cards rendered from data
│   │   ├── data/
│   │   │   └── portfolio-content.ts  # Single source of truth for all content
│   │   ├── app.component.html      # Root layout and credibility bar
│   │   ├── app.component.scss
│   │   ├── app.component.ts        # Theme initialisation on app load
│   │   └── app.config.ts
│   ├── index.html                  # HTML shell with meta tags and font imports
│   ├── main.ts
│   └── styles.scss                 # Global tokens, reset, and theme variables
├── amplify.yml                     # AWS Amplify build specification
├── angular.json
├── package.json
└── tsconfig.json
```

---

## Content Data

All project cards and training video cards are driven by `src/app/data/portfolio-content.ts`. This is the only file you need to edit to add, remove, or update portfolio content.

**Projects** use the `Project` interface:

```ts
export interface Project {
  number: string;      // display order e.g. '01'
  title: string;
  category: string;    // shown as a label on the card
  description: string;
  stack: string[];     // technology tags
  github: string;      // required link
  article?: string;    // optional write-up link
  featured?: string;   // short label shown on the card visual
}
```

**Training videos** use the `TrainingVideo` interface:

```ts
export interface TrainingVideo {
  title: string;
  event: string;       // event name and year
  description: string;
  url: string;         // YouTube or Drive link
  kind: string;        // topic label shown on the thumbnail
}
```

Speaking engagements are defined directly in `src/app/components/speaking/speaking.component.ts` as an inline array on the component class.

---

## Theming

The app ships with a dark theme by default and a light theme toggle.

- On first visit, the theme follows the operating system colour preference via `prefers-color-scheme`.
- The user's choice is persisted in `localStorage` under the key `portfolio-theme`.
- Theme switching is handled in `NavbarComponent.toggleTheme()` and initialised in `AppComponent.ngOnInit()`.

CSS custom properties for both themes are defined in `src/styles.scss`:

```scss
:root {
  --bg: #060a0f;
  --surface: #0c131b;
  --accent: #d4efaa;
  /* ... */
}

:root[data-theme='light'] {
  --bg: #f4f7f3;
  --surface: #ffffff;
  --accent: #547d28;
  /* ... */
}
```

To change the colour palette, update the custom properties in `src/styles.scss`. All components inherit from these tokens.

---

## Personalisation Checklist

Work through this list before publishing the site.

- [ ] **Portrait** -- Replace `public/assets/linkedin profile.jpg` with your preferred headshot. The image is referenced in both `hero.component.html` and `about.component.html`.
- [ ] **CV** -- Confirm `public/assets/Belinda_Ntinyari_DevOps_Resume_October.pdf` is your latest CV. The hero links to this file directly.
- [ ] **Projects** -- Review all project descriptions, GitHub links, and article links in `portfolio-content.ts`.
- [ ] **Training videos** -- Confirm all YouTube and Google Drive URLs are correct and publicly accessible.
- [ ] **Speaking engagements** -- Update the `engagements` array in `speaking.component.ts` with your latest talks.
- [ ] **Meta description** -- Update the `<meta name="description">` tag in `src/index.html` if needed.
- [ ] **Page title** -- The `<title>` in `src/index.html` currently reads `Belinda Ntinyari | Cloud & DevOps Engineer`. Update if your title changes.
- [ ] **Social links** -- GitHub, LinkedIn, and Medium links appear in both `hero.component.html` and `contact.component.html`. Confirm they are correct.
- [ ] **Email address** -- The contact section links to `ntinyaribelinda@gmail.com`. Update in `contact.component.html` if this changes.

---

## AWS Amplify Deployment

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/<your-username>/belinda-portfolio.git
git push -u origin main
```

### Step 2: Connect to AWS Amplify

1. Sign in to the [AWS Amplify Console](https://console.aws.amazon.com/amplify).
2. Choose **Create new app** then **Host web app**.
3. Select **GitHub** as the source, authorise access, and choose your repository and branch.
4. Amplify will detect `amplify.yml` automatically. Confirm the following settings:

   | Setting | Value |
   |---|---|
   | Build command | `npm run build` |
   | Output directory | `dist/belinda-portfolio/browser` |

5. Click **Save and deploy**.

Amplify will provision a live URL at `https://<branch>.amplifyapp.com` after the first successful build.

### Step 3: Custom domain (optional)

In the Amplify Console, go to **Domain management** and connect your custom domain. Amplify provisions an SSL certificate automatically via AWS Certificate Manager.

### Step 4: SPA rewrite rule

The `public/_redirects` file handles client-side routing fallback:

```
/* /index.html 200
```

If you ever need to add this manually in the Amplify Console, go to **Rewrites and redirects** and add:

| Source address | Target address | Type |
|---|---|---|
| `</^[^.]+$\|\.(?!(css\|gif\|ico\|jpg\|js\|png\|txt\|svg\|woff\|woff2\|ttf\|map\|json)$)([^.]+$)/>` | `/index.html` | `200 (Rewrite)` |

---

## Build Configuration

The production build is configured in `angular.json` using the `@angular/build:application` builder.

```bash
# Production build
npm run build

# Output location
dist/belinda-portfolio/browser/
```

Build budgets are set in `angular.json`:

| Budget type | Warning threshold | Error threshold |
|---|---|---|
| Initial bundle | 500 kB | 1 MB |
| Any component style | 8 kB | 16 kB |

Output filenames include a content hash in production (`outputHashing: all`) for reliable cache busting on Amplify.

---

> Built and maintained by [Belinda Ntinyari](https://www.linkedin.com/in/belinda-ntinyari/) -- Cloud & DevOps Engineer, AWS Community Builder, Cloud Trainer. Nairobi, Kenya.
