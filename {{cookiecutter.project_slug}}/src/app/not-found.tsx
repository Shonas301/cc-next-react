{% raw %}import Box from '@mui/joy/Box'
import Typography from '@mui/joy/Typography'
import Button from '@mui/joy/Button'
import Link from 'next/link'

export default function NotFound() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: 2,
        p: 4,
      }}
    >
      <Typography level="h1">404</Typography>
      <Typography level="body-lg" sx={{ color: 'neutral.600' }}>
        Page not found
      </Typography>
      <Button component={Link} href="/">
        Go home
      </Button>
    </Box>
  )
}
{% endraw %}
