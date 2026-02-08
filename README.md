# cc-next-react

An opinionated [cookiecutter](https://cookiecutter.readthedocs.io/) template for bootstrapping production-ready Next.js 15 applications with TypeScript, MUI Joy UI, and modern tooling.

## Prerequisites

- Python 3.7+
- [cookiecutter](https://cookiecutter.readthedocs.io/en/latest/installation.html) (`pip install cookiecutter`)
- Node.js 20+
- [pnpm](https://pnpm.io/) 10+

## Quick Start

```bash
cookiecutter gh:jasonshipp/cc-next-react
```

Follow the prompts to configure your project, then:

```bash
cd your-project-slug
pnpm install   # if you didn't choose auto_install
pnpm dev
```

## Template Variables

| Variable | Default | Description |
|---|---|---|
| `project_name` | `My Next App` | Human-readable project name |
| `project_slug` | (derived from name) | URL-safe project directory name, auto-generated from `project_name` |
| `description` | `A Next.js 15 application` | Short project description used in package.json and README |
| `author_name` | `Your Name` | Author name for package.json |
| `author_email` | `you@example.com` | Author email for package.json |
| `version` | `0.1.0` | Initial semver version |
| `include_supabase` | `yes` | Include Supabase client setup and environment config |
| `include_auth` | `yes` | Include Supabase Auth with middleware (requires `include_supabase`) |
| `include_docker` | `no` | Include Dockerfile, docker-compose.yml, and .dockerignore |
| `include_ci` | `yes` | Include GitHub Actions CI workflow |
| `include_e2e` | `yes` | Include Playwright end-to-end testing setup |
| `init_git` | `yes` | Initialize a git repo with an initial commit |
| `auto_install` | `yes` | Run `pnpm install` after project generation |

## What's Included

### Core Stack

- **Next.js 15** with App Router and React 19
- **TypeScript** with strict configuration
- **MUI Joy UI** for component library and theming
- **Emotion** for CSS-in-JS styling

### Code Quality

- **ESLint** with Next.js recommended rules
- **Prettier** for consistent formatting
- **Husky** with pre-commit hooks
- **lint-staged** for running linters on staged files only

### Testing

- **Vitest** for unit and integration testing
- **React Testing Library** for component tests
- **Playwright** for end-to-end testing (optional)

### Infrastructure

- **Supabase** client and auth middleware (optional)
- **Docker** with multi-stage production build (optional)
- **GitHub Actions** CI pipeline with lint, typecheck, test, and build steps (optional)
- **pnpm** as the package manager

### Developer Experience

- Path aliases (`@/*` mapped to `./src/*`)
- Environment variable validation with `.env.example`
- Organized `src/` directory structure with `app/`, `components/`, `lib/`, and `types/`

## Opinionated Choices

This template makes deliberate choices about tooling. Here's the reasoning:

- **pnpm over npm/yarn**: faster installs, strict dependency resolution, and efficient disk usage via content-addressable storage.
- **MUI Joy UI over other component libraries**: clean, modern design system with excellent TypeScript support and deep customization through CSS variables. lighter and more flexible than MUI Material.
- **Vitest over Jest**: native ESM support, faster execution, and first-class TypeScript support without extra configuration. compatible with the Jest API for easy migration.
- **Playwright over Cypress**: faster cross-browser testing, better TypeScript integration, and more reliable auto-waiting. runs tests in real browsers without a separate driver.
- **Prettier + ESLint over ESLint-only**: separation of concerns. prettier handles formatting, eslint handles code quality. avoids conflicting rules.
- **Husky + lint-staged**: catch issues before they reach CI. only lint files that are actually changing to keep commits fast.
- **Supabase over custom auth**: open-source, self-hostable BaaS with excellent DX. row-level security, real-time subscriptions, and auth out of the box.
- **App Router over Pages Router**: the future of Next.js. server components, streaming, and improved data fetching patterns.

## Project Structure (generated)

```
your-project/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── ThemeProvider.tsx
│   ├── lib/
│   │   ├── theme.ts
│   │   └── supabase/        # if include_supabase
│   │       ├── client.ts
│   │       └── server.ts
│   └── types/
├── e2e/                      # if include_e2e
├── .github/workflows/        # if include_ci
├── Dockerfile                # if include_docker
├── docker-compose.yml        # if include_docker
├── vitest.config.ts
├── playwright.config.ts      # if include_e2e
├── .env.example
├── package.json
├── tsconfig.json
└── next.config.ts
```

## License

MIT
