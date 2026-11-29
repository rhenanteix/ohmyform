import React from 'react'
import { ConfigProvider } from 'antd'
import en from 'antd/lib/locale/en_US'
import ptBR from 'antd/lib/locale/pt_BR'
import ptPT from 'antd/lib/locale/pt_PT'
import es from 'antd/lib/locale/es_ES'
import ar from 'antd/lib/locale/ar_EG'
import cn from 'antd/lib/locale/zh_CN'
import da from 'antd/lib/locale/da_DK'
import de from 'antd/lib/locale/de_DE'
import fr from 'antd/lib/locale/fr_FR'
import hi from 'antd/lib/locale/hi_IN'
import it from 'antd/lib/locale/it_IT'
import ja from 'antd/lib/locale/ja_JP'
import nl from 'antd/lib/locale/nl_NL'
import pl from 'antd/lib/locale/pl_PL'
import ru from 'antd/lib/locale/ru_RU'
import sv from 'antd/lib/locale/sv_SE'
import ta from 'antd/lib/locale/ta_IN'
import uk from 'antd/lib/locale/uk_UA'
import { useTranslation } from 'react-i18next'
import { normalizeLanguage } from '../i18n'

const locales = {
  en,
  pt_BR: ptBR,
  pt_PT: ptPT,
  es,
  ar,
  cn,
  da,
  de,
  fr,
  hi,
  it,
  ja,
  nl,
  pl,
  ru,
  sv,
  ta,
  uk,
}

export const InterfaceLocale: React.FC = ({ children }) => {
  const { i18n } = useTranslation()
  return (
    <ConfigProvider locale={locales[normalizeLanguage(i18n.language)] || en}>
      {children}
    </ConfigProvider>
  )
}
