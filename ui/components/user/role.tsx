import { Tag } from 'antd'
import React, { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

const ROLE_LABELS: Record<string, string> = {
  superuser: 'role.superuser',
  admin: 'role.admin',
  user: 'role.user',
}

export const UserRole: React.FC<{ roles: string[] }> = ({ roles }) => {
  const { t } = useTranslation()
  let color: string
  let level = 'user'
  const css: CSSProperties = {}

  if (roles.includes('superuser')) {
    color = 'red'
    level = 'superuser'
  } else if (roles.includes('admin')) {
    color = 'orange'
    level = 'admin'
  } else if (roles.includes('user')) {
    color = '#F0F0F0'
    css.color = '#AAA'
    level = 'user'
  }

  const key = ROLE_LABELS[level]
  const translated = key ? t(`admin:${key}`) : ''
  const label = translated && translated !== `admin:${key}` ? translated : level.toUpperCase()

  return (
    <Tag color={color} style={css}>
      {label}
    </Tag>
  )
}
