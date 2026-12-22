# Repository Guidelines

## Project Structure & Module Organization

This repository is an Astro website. Route pages live in `src/pages/` (`index.astro`, `servicii.astro`, `pachete-smart-home.astro`, and `contact.astro`). Shared page chrome belongs in `src/layouts/`; reusable UI belongs in `src/components/`; site-wide and component styles live in `src/styles/`. Images, icons, and fonts are organized under `src/assets/` by format or purpose. Static files served as-is belong in `public/`. Playwright end-to-end coverage is in `tests/site.spec.ts`.

## Build, Test, and Development Commands

- `npm run dev` starts Astro locally for development.
- `npm run build` creates the production site in `dist/`.
- `npm run preview` serves the production build locally.
- `npm test` runs the Playwright suite in desktop and mobile Chromium projects.
- `npm run test:install` installs the Chromium browser used by Playwright.

Run `npm run build` and `npm test` before submitting changes that affect pages, shared components, or configuration.

## Coding Style & Naming Conventions

Follow the existing Astro and TypeScript style: double-quoted imports, semicolons in TypeScript, and two-space indentation in page and component markup. Use descriptive PascalCase names for reusable component files (for example, `ServiciiCard.astro`), lowercase kebab-case for route and stylesheet files, and semantic HTML landmarks. Keep page-specific content in its route file and shared behavior in components. There is no configured formatter or linter; match nearby formatting and avoid unrelated reformatting.

## Testing Guidelines

Tests use `@playwright/test`. Add or update end-to-end checks in `tests/site.spec.ts` using behavior-focused names such as `contact form explains required fields and consent`. Cover both responsive layouts when a change affects navigation or page sizing. Prefer assertions against accessible roles, labels, and visible user outcomes. Keep tests independent of real third-party services by stubbing network requests where appropriate.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase imperative or descriptive subjects (for example, `removed console.log` and `fixed workflow`); keep subjects concise and focused. Pull requests should summarize the user-visible change, note relevant test/build results, and include screenshots for visual changes. Link related issues when available and call out any configuration or behavior changes reviewers should know about.

## Configuration & Assets

Use the existing npm scripts and lockfile when changing dependencies. Keep secrets and local environment files out of version control. Optimize and add visual assets under the appropriate `src/assets/` subdirectory, using Astro asset imports when an image is processed by the build.
