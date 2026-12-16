# Memoire Ventures website

A responsive React 19, TypeScript and Vite website for Memoire Ventures. The portfolio is organized around four connected offering pools: IT Solutions, IoT Solutions, AI Infrastructure and Operations Intelligence, and AI Governance and Risk.

## Local development

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL after startup. Route handling uses the Vite single-page application fallback.

## Routes

- `/` — Home
- `/solutions` — Connected portfolio overview
- `/solutions/it-solutions` — IT Solutions
- `/solutions/iot-solutions` — IoT Solutions
- `/solutions/ai-infrastructure-intelligence` — AI Infrastructure and Operations Intelligence
- `/solutions/ai-governance-risk` — AI Governance and Risk
- `/industries` — Industry use cases
- `/services` — How we work and delivery lifecycle
- `/about` — Company overview and editable company details
- `/contact` — Inquiry form prototype
- `/privacy`, `/terms` — Draft legal pages

## Build and quality checks

```bash
npm run lint
npm run build
npm run preview
```

The build runs TypeScript project checks before producing the production bundle. ESLint covers the React and TypeScript source.

## Before publication

- Set `VITE_SITE_URL` in the deployment environment and replace the canonical URL placeholder in `index.html` with the verified primary domain.
- Add verified business contact details: `[ADD EMAIL]`, `[ADD PHONE]`, `[ADD BUSINESS ADDRESS]` and `[ADD SERVICE REGIONS]`.
- Complete About page information: `[ADD FOUNDER MESSAGE]`, `[ADD FOUNDER NAME AND TITLE]`, `[ADD TEAM BIOS]`, `[ADD COMPANY BACKGROUND]` and `[ADD OPERATING LOCATIONS]`.
- Complete the legal drafts: `[ADD EFFECTIVE DATE]`, `[ADD LEGAL REGISTRATION NUMBER OR OTHER REQUIRED ID]`, `[ADD REGISTERED OFFICE ADDRESS]`, `[ADD PRIVACY CONTACT EMAIL]`, `[ADD BUSINESS EMAIL]`, `[ADD VERIFIED DATA CATEGORIES AND PURPOSES]`, `[DESCRIBE VERIFIED USES, SERVICE PROVIDERS, SHARING AND ANY CROSS-BORDER TRANSFERS]`, `[ADD VERIFIED RETENTION PERIODS, DELETION PROCESS AND SECURITY PRACTICES]`, `[ADD APPLICABLE PRIVACY RIGHTS, HOW TO MAKE A REQUEST AND ANY COMPLAINT OR REGULATOR CONTACT DETAILS]`, `[CONFIRM WHETHER COOKIES OR ANALYTICS ARE USED; IF SO, IDENTIFY THEM AND EXPLAIN USER CHOICES]`, `[ADD VERIFIED OWNERSHIP, PERMITTED USE AND RESTRICTIONS FOR WEBSITE CONTENT]`, `[ADD EXTERNAL SERVICE DETAILS OR REMOVE]`, `[ADD COUNSEL-APPROVED DISCLAIMERS, LIABILITY TERMS AND ANY REQUIRED CONSUMER OR STATUTORY NOTICES]` and `[ADD GOVERNING JURISDICTION]`. Have qualified counsel review both draft pages before publication.
- Connect the inquiry form to an approved service or backend and confirm its data collection, retention, privacy and error handling. Today it validates in the browser and displays a demo-only success state without sending or storing submissions.
- Confirm planned service capabilities and the delivery role of any qualified specialists or partners. No credentials, customer deployments, performance claims or certifications are asserted in this draft.
- The site serves the Playfair Display and Jost variable fonts locally from `public/fonts/`; their SIL Open Font License texts are included in the production output beside the font files. `@font-face` loads Playfair Display for headings and Jost for body text and interface elements. Futura remains a secondary fallback after Jost when installed on the visitor’s system.

## Assets

- `public/images/industrial-pump-room.jpg` is an original AI-generated illustrative image. It depicts no customer site or deployment; its alt text and caption identify it as illustrative.
- `public/images/memoire-mark.png` is a transparent crop of the icon from the user-provided logo image. The wordmark and original white background are excluded. The mark is displayed inside the yellow logo box.
- `public/favicon.png` uses the supplied brand mark.

## Project structure

- `src/pages/` contains the home, overview, four offering-pool, industry, delivery, about, contact and legal pages.
- `src/components/` contains the shared navigation, footer, cards, icon library and reusable offering-pool page content.
- `src/data.ts` holds offering, industry, lifecycle, FAQ and metadata content.
- `src/styles.css` contains the design system, responsive layouts, focus states and reduced-motion behavior.
