import React from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from 'src/components/primitives'

export default function Forbidden() {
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
        403
      </h1>
      <h2
        style={{
          fontSize: 24,
          fontWeight: 600,
          margin: '0 0 var(--omf-spacing-3)',
        }}
      >
        {t('common:forbidden.title')}
      </h2>
      <p
        style={{
          fontSize: 16,
          color: 'var(--omf-colors-text-secondary)',
          margin: '0 0 var(--omf-spacing-8)',
        }}
      >
        {t('common:forbidden.message')}
      </p>
      <Button as="a" href="/">
        {t('common:forbidden.home')}
      </Button>
    </div>
  )
}
