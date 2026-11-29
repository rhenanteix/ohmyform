import React from 'react'
import styled from 'styled-components'
import { FiGlobe, FiChevronDown } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { languages, normalizeLanguage } from '../i18n'

const Control = styled.label`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #514b58;
  background: #fff;
  border: 1px solid #e5e0e7;
  border-radius: 12px;
  min-height: 42px;
  max-width: 100%;
  padding: 0 12px;
  > svg {
    flex-shrink: 0;
    pointer-events: none;
  }
  select {
    appearance: none;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    padding: 10px 20px 10px 0;
    width: 100%;
    min-width: 0;
    outline: none;
  }
  > svg:last-child {
    position: absolute;
    right: 10px;
  }
  &:focus-within {
    outline: 3px solid #dfc9e6;
    outline-offset: 3px;
  }
`
const names: Record<string, string> = {
  en: 'English',
  pt_BR: 'Português (BR)',
  pt_PT: 'Português (PT)',
  es: 'Español',
  ar: 'العربية',
  cn: '中文',
  da: 'Dansk',
  de: 'Deutsch',
  fr: 'Français',
  hi: 'हिन्दी',
  it: 'Italiano',
  ja: '日本語',
  nl: 'Nederlands',
  pl: 'Polski',
  ru: 'Русский',
  sv: 'Svenska',
  ta: 'தமிழ்',
  uk: 'Українська',
}
export const LanguageSelector = () => {
  const { t, i18n } = useTranslation()
  return (
    <Control>
      <FiGlobe aria-hidden="true" />
      <select
        aria-label={t('admin:selectLanguage')}
        value={normalizeLanguage(i18n.language)}
        onChange={(event) => void i18n.changeLanguage(event.target.value)}
      >
        {languages.map((language) => (
          <option key={language} value={language}>
            {names[language] || language}
          </option>
        ))}
      </select>
      <FiChevronDown aria-hidden="true" />
    </Control>
  )
}
