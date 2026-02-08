{% raw %}'use client'

import Box from '@mui/joy/Box'
import Typography from '@mui/joy/Typography'
import Button from '@mui/joy/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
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
      <Typography level="h2">Something went wrong</Typography>
      <Typography level="body-md" sx={{ color: 'neutral.600' }}>
        {error.message || 'An unexpected error occurred.'}
      </Typography>
      <Button onClick={reset}>Try again</Button>
    </Box>
  )
}
{% endraw %}
