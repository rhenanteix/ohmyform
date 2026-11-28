import { HomeOutlined, MessageOutlined, TeamOutlined } from '@ant-design/icons'
import { UserOutlined } from '@ant-design/icons/lib'
import React from 'react'

export interface SideMenuElement {
  items?: SideMenuElement[]

  key: string
  name: string
  group?: boolean
  href?: string
  icon?: JSX.Element
  role?: 'superuser' | 'admin' | 'user'
}

export const sideMenu: SideMenuElement[] = [
  { key: 'home', name: 'admin:home', href: '/admin', icon: <HomeOutlined /> },
  {
    key: 'forms',
    name: 'admin:forms',
    href: '/admin/forms',
    icon: <MessageOutlined />,
    role: 'user',
  },
  { key: 'profile', name: 'admin:profile', href: '/admin/profile', icon: <UserOutlined /> },
  {
    key: 'administration',
    name: 'admin:administration',
    group: true,
    role: 'admin',
    items: [{ key: 'users', name: 'admin:users', href: '/admin/users', icon: <TeamOutlined /> }],
  },
]
