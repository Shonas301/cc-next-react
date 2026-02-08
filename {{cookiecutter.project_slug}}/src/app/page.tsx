import Box from '@mui/joy/Box'
import Typography from '@mui/joy/Typography'

export default function Home() {
  return (
    <Box
      sx={% raw %}{{{% endraw %}
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: 2,
        p: 4,
      {% raw %}}}{% endraw %}
    >
      <Typography level="h1">{{ cookiecutter.project_name }}</Typography>
      <Typography level="body-lg" sx={% raw %}{{{% endraw %} color: 'neutral.600' {% raw %}}}{% endraw %}>
        {{ cookiecutter.description }}
      </Typography>
    </Box>
  )
}
