import os
import shutil
import subprocess

PROJECT_DIR = os.path.abspath(os.curdir)


def remove_path(path):
    """remove a file or directory if it exists."""
    full_path = os.path.join(PROJECT_DIR, path)
    if os.path.isdir(full_path):
        shutil.rmtree(full_path)
    elif os.path.isfile(full_path):
        os.remove(full_path)


# conditionally remove docker files
if '{{ cookiecutter.include_docker }}' != 'yes':
    remove_path('Dockerfile')
    remove_path('docker-compose.yml')
    remove_path('.dockerignore')

# conditionally remove ci files
if '{{ cookiecutter.include_ci }}' != 'yes':
    remove_path('.github')

# conditionally remove e2e files
if '{{ cookiecutter.include_e2e }}' != 'yes':
    remove_path('e2e')
    remove_path('playwright.config.ts')

# conditionally remove supabase files (auth also requires supabase)
if '{{ cookiecutter.include_supabase }}' != 'yes':
    remove_path('src/lib/supabase')
    remove_path('middleware.ts')

# initialize git repository
if '{{ cookiecutter.init_git }}' == 'yes':
    subprocess.run(['git', 'init'], cwd=PROJECT_DIR, check=True)
    subprocess.run(['git', 'add', '.'], cwd=PROJECT_DIR, check=True)
    subprocess.run(
        ['git', 'commit', '-m', 'Initial commit from cc-next-react'],
        cwd=PROJECT_DIR,
        check=True,
    )

# auto install dependencies
if '{{ cookiecutter.auto_install }}' == 'yes':
    print('\nInstalling dependencies with pnpm...')
    subprocess.run(['pnpm', 'install'], cwd=PROJECT_DIR, check=True)

# print next steps
print('\n' + '=' * 50)
print('Project "{{ cookiecutter.project_slug }}" created successfully!')
print('=' * 50)
print()
print('Next steps:')
print('  cd {{ cookiecutter.project_slug }}')
if '{{ cookiecutter.auto_install }}' != 'yes':
    print('  pnpm install')
if '{{ cookiecutter.include_supabase }}' == 'yes':
    print('  cp .env.example .env  # fill in your supabase credentials')
print('  pnpm dev')
print()
