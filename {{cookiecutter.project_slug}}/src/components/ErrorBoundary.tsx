{% raw %}'use client'

import { Component, type ReactNode } from 'react'
import Box from '@mui/joy/Box'
import Typography from '@mui/joy/Typography'
import Button from '@mui/joy/Button'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography level="h3">Something went wrong</Typography>
          <Typography level="body-md" sx={{ mt: 1, color: 'neutral.600' }}>
            {this.state.error?.message || 'An unexpected error occurred.'}
          </Typography>
          <Button
            sx={{ mt: 2 }}
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            Try again
          </Button>
        </Box>
      )
    }

    return this.props.children
  }
}
{% endraw %}
