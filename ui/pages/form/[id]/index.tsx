import { InterfaceLocale } from '../../../components/interface-locale'
import { dateLocale } from '../../../i18n'
import { createInstance } from 'i18next'
import { ErrorPage } from 'components/error.page'
import { LoadingPage } from 'components/loading.page'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useEffect, useMemo } from 'react'
import { I18nextProvider, useTranslation } from 'react-i18next'
import { CardLayout } from '../../../components/form/layouts/card'
import { SliderLayout } from '../../../components/form/layouts/slider'
import { useSubmission } from '../../../components/use.submission'
import { useFormPublicQuery } from '../../../graphql/query/form.public.query'

const Index: NextPage = () => {
  const { t, i18n } = useTranslation()
  const router = useRouter()
  const submission = useSubmission(router.query.id as string)

  const { loading, data, error } = useFormPublicQuery({
    variables: {
      id: router.query.id as string,
    },
    skip: !router.isReady,
  })

  useEffect(() => {
    // Keep form content and accessible document language in sync.
    if (!data) {
      return
    }

    if (i18n.language !== data.form.language) {
      i18n
        .changeLanguage(data.form.language)
        .catch((e: Error) => console.error('failed to change language', e))
    }
    const previous = document.documentElement.lang
    document.documentElement.lang = dateLocale(data.form.language)
    return () => {
      document.documentElement.lang = previous
    }
  }, [data, i18n])

  if (loading || !router.isReady) {
    return <LoadingPage message={t('form:build')} />
  }

  if (error || !data?.form) {
    return <ErrorPage />
  }

  switch (data.form.design.layout) {
    case 'card':
      return <CardLayout form={data.form} submission={submission} />

    case 'slider':
    default:
      return <SliderLayout form={data.form} submission={submission} />
  }
}

// A form's language belongs to that form, not to the visitor's saved UI preference.
const PublicForm: NextPage = () => {
  const { i18n } = useTranslation()
  const formI18n = useMemo(() => {
    const instance = createInstance()
    void instance.init({
      resources: i18n.options.resources,
      lng: i18n.language,
      fallbackLng: 'en',
      defaultNS: 'common',
      initImmediate: false,
      interpolation: { escapeValue: false },
    })
    return instance
  }, [i18n])
  return (
    <I18nextProvider i18n={formI18n}>
      <InterfaceLocale>
        <Index />
      </InterfaceLocale>
    </I18nextProvider>
  )
}

export default PublicForm
