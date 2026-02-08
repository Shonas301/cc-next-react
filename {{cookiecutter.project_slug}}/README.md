# {{ cookiecutter.project_name }}

{{ cookiecutter.description }}

## getting started

```bash
# install dependencies
pnpm install

# start development server
pnpm dev

# open http://localhost:3000
```
{%- if cookiecutter.include_supabase == 'yes' %}

## environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```
{%- endif %}

## scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run tests with Vitest |
| `pnpm format` | Format code with Prettier |
| `pnpm clean` | Remove .next build directory |
{%- if cookiecutter.include_e2e == 'yes' %}
| `pnpm test:e2e` | Run Playwright e2e tests |
{%- endif %}
