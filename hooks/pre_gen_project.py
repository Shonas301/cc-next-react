import re
import sys

slug = '{{ cookiecutter.project_slug }}'
include_auth = '{{ cookiecutter.include_auth }}'
include_supabase = '{{ cookiecutter.include_supabase }}'

# validate slug
if not re.match(r'^[a-z][a-z0-9-]+$', slug):
    print(f'ERROR: "{slug}" is not a valid project slug.')
    print('Slug must start with a lowercase letter and contain only lowercase letters, numbers, and hyphens.')
    sys.exit(1)

# warn about auth requiring supabase
if include_auth == 'yes' and include_supabase == 'no':
    print('WARNING: include_auth requires include_supabase.')
    print('Auth will be disabled since supabase is not included.')
