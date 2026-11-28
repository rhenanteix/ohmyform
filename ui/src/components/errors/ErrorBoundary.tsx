'use client'

import React, { ReactNode, ErrorInfo } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from 'src/components/primitives'

interface ErrorPageProps {
  error: Error
  reset: () => void
}

export const ErrorPage: React.FC<ErrorPageProps> = ({ error, reset }) => {
  const { t } = useTranslation()
  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 32,
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          marginBottom: 12,
          fontSize: 24,
          fontWeight: 600,
        }}
      >
        {t('common:error.title')}
      </h1>
      <p
        style={{
          marginBottom: 24,
          fontSize: 15,
          lineHeight: 1.6,
        }}
      >
        {t('common:error.message')}
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button onClick={reset}>{t('common:error.retry')}</Button>
        <Button variant="ghost" onClick={() => window.location.assign('/')}>
          {t('common:error.home')}
        </Button>
      </div>
      <details
        style={{
          marginTop: 24,
          textAlign: 'left',
          width: '100%',
          maxWidth: 480,
        }}
      >
        <summary style={{ cursor: 'pointer', fontSize: 12 }}>{t('common:error.retry')}</summary>
        <pre style={{ marginTop: 8, fontSize: 11, overflow: 'auto' }}>{error.message}</pre>
      </details>
    </div>
  )
}

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, _info: ErrorInfo): void {}

  reset = (): void => {
    this.setState({ error: null })
  }

  render(): ReactNode {
    const { error } = this.state
    if (error) {
      return <ErrorPage error={error} reset={this.reset} />
    }
    return this.props.children
  }
}

export default ErrorBoundary
