import i18n from 'i18next'
import detector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import { resources } from './locales'

export const languages = Object.keys(resources)
export const normalizeLanguage = (value = 'en') => {
  const locale = value.replace('-', '_')
  if (/^pt(_PT)?$/i.test(locale)) return locale.includes('_') ? 'pt_PT' : 'pt_BR'
  if (/^pt/i.test(locale)) return 'pt_BR'
  if (/^(zh|cn)/i.test(locale)) return 'cn'
  const base = locale.split('_')[0].toLowerCase()
  return languages.includes(base) ? base : 'en'
}
export const dateLocale = (value: string) =>
  normalizeLanguage(value).replace('_', '-').replace(/^cn$/, 'zh-CN')

void i18n
  .use(detector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },
    interpolation: { escapeValue: false },
    resources: {
      ...resources,
      'pt-BR': resources.pt_BR,
      'pt-PT': resources.pt_PT,
      pt: resources.pt_BR,
      zh: resources.cn,
      'zh-CN': resources.cn,
    },
    defaultNS: 'common',
    react: {
      useSuspense: process.browser,
      transSupportBasicHtmlNodes: true,
      transKeepBasicHtmlNodesFor: [
        'br', 'strong', 'i', 'em', 'u',
      ],
    },
  })

if (typeof window !== 'undefined') {
  const updateDocumentLanguage = (language: string) => {
    document.documentElement.lang = dateLocale(language)
  }
  i18n.on('languageChanged', updateDocumentLanguage)
  updateDocumentLanguage(i18n.language || 'en')
}
