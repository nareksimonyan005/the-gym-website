# The Gym Armenia

An independent, multilingual fitness website concept designed to showcase gym facilities, specialized training services, membership options, and prospective member experiences.

> **Disclaimer:** This is an independent portfolio concept. It is not the official website of The Gym Armenia and does not imply an affiliation, endorsement, or commission from the business.

## Project Overview

The project explores how a fitness business can communicate its facilities, training programs, membership options, and additional services through a unified website experience.

The website supports Armenian, Russian, and English.

## Features

### Facilities and Services

- Gym floor presentation
- Boxing
- Stretching
- Kinesiotherapy
- Personal training
- Gift card presentation

### Member Experience

- Membership and pricing information
- Training schedule
- Trainer profiles
- Frequently asked questions
- Trial registration and contact form demonstrations
- Armenian, Russian, and English language switching

The trial and contact forms are frontend demonstrations without production backend submission.

The gift card section presents the concept of a service and should not be interpreted as a functioning payment or purchasing system.

## Technology Stack

| Technology | Version |
|---|---|
| React | 19 |
| TypeScript | 7 |
| Vite | 8 |
| Tailwind CSS | 4 |
| Lucide React | As declared in package.json |

The project manifest also includes Express, dotenv, and @google/genai. Their presence does not establish that production backend services or AI functionality are operational.

## Getting Started

### Prerequisites

The following versions were used during local testing:

- Node.js 24.19.0
- npm 11.17.0

### Installation

From the project root, install the dependencies:

```bash
npm install --ignore-scripts --legacy-peer-deps
```

This installation method was used successfully during local testing of the portfolio projects.

It should be treated as a temporary compatibility workaround rather than a confirmed long-term dependency-management solution.

### Development

Start the local development server:

```bash
npm run dev -- --host 127.0.0.1
```

Open the local address displayed in the terminal.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript checks without emitting files |

The existing clean script uses `rm` and is not portable across standard Windows shell environments.

## Project Structure

```text
the-gym-website/
├── public/
├── src/
│   └── assets/
│       └── images/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Testing and Validation

The following checks were completed during local development:

| Check | Result |
|---|---|
| TypeScript checks | Passed |
| Production build | Passed |
| Desktop homepage | Rendered in a limited smoke test |
| Language switch | HY to EN checked |
| Navigation | Services and Join checked |
| Empty trial form validation | Checked |
| Production form submission | Not implemented |
| Comprehensive testing | Not performed |
| Mobile testing | Not performed |

Vite produced a configuration warning involving `__dirname`. This warning remains unresolved.

These results describe limited local checks rather than comprehensive production testing.

## Deployment Status

Google AI Studio marked the application as published. However, a publicly accessible deployment URL has not been independently verified.

A live demonstration link will be added once the deployment has been confirmed.

## Security and Repository Hygiene

The `.gitignore` excludes environment files, installed dependencies, generated output, and Google AI Studio metadata.

A preliminary text search for common credential patterns and email addresses did not identify actual credentials. Only placeholders and identifiers were identified.

The search was not exhaustive and did not include binary assets. No comprehensive security audit has been performed.

## Branding, Assets, and Licensing

The owner reports permission for demo use of the images. Rights to use business-related branding and logos remain to be clarified.

Any references to external brands or commercial relationships, including PUMA, are unverified. Their presence in the concept does not establish an actual partnership or endorsement.

Business-related information and service descriptions should not be interpreted as independently verified representations of the business.

The site links to the Google-hosted Manrope font. Google Fonts lists Manrope under the SIL Open Font License 1.1. This font license does not establish a license for the project as a whole.

No project-wide license is asserted in this README.

The repository is intended to remain private until publication is separately approved and outstanding asset rights and brand-related claims have been resolved.

## Author

**Narek Simonyan**

Web Design & Development

GitHub: https://github.com/nareksimonyan005

**Initial private repository status:** Images are included based on the owner's stated permission for demo use. The logo component is withheld pending rights clarification; a fresh clone may not build or reproduce the design until it is added.