import React from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from 'src/components/primitives'

export const ErrorPage: React.FC = () => {
  const { t } = useTranslation()
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--omf-spacing-8)',
        background: 'var(--omf-colors-background-primary)',
        color: 'var(--omf-colors-text-primary)',
      }}
    >
      <h1
        style={{
          fontSize: 96,
          lineHeight: 1,
          fontWeight: 800,
          color: 'var(--omf-colors-semantic-error-DEFAULT)',
          margin: '0 0 var(--omf-spacing-4)',
        }}
      >
        500
      </h1>
      <h2
        style={{
          fontSize: 24,
          fontWeight: 600,
          margin: '0 0 var(--omf-spacing-3)',
        }}
      >
        {t('common:error.title')}
      </h2>
      <p
        style={{
          fontSize: 16,
          color: 'var(--omf-colors-text-secondary)',
          margin: '0 0 var(--omf-spacing-8)',
        }}
      >
        {t('common:error.message')}
      </p>
      <div style={{ display: 'flex', gap: 'var(--omf-spacing-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button onClick={() => window.location.reload()}>
          {t('common:error.retry')}
        </Button>
        <Button variant="ghost" as="a" href="/">
          {t('common:error.home')}
        </Button>
      </div>
    </div>
  )
}
