import { Form } from 'antd'
import { AdminStructure } from 'components/admin/structure'
import { withAuth } from 'components/with.auth'
import { useFormCreateMutation } from 'graphql/mutation/form.create.mutation'
import { useFormUpdateMutation } from 'graphql/mutation/form.update.mutation'
import { NextPage } from 'next'
import { useRouter } from 'next/router'
import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Button, Input, useToast } from 'src/components/primitives'
import { normalizeLanguage } from '../../../i18n'
import { TemplateChooser } from '../../../components/form/starter/template.chooser'
import { formTemplates, templateFields } from '../../../components/form/starter/templates'

const CreateCanvas = styled.div`
  max-width: 720px;
  margin: 16px auto 48px;
  .eyebrow {
    font-size: 11px;
    letter-spacing: 1.6px;
    color: var(--omf-color-primary-600);
    font-weight: 600;
  }
  h1 {
    font-size: clamp(28px, 4vw, 38px);
    letter-spacing: -1.3px;
    line-height: 1.2;
    font-weight: 600;
    margin: 14px 0;
  }
  .intro {
    color: var(--omf-color-text-secondary);
    font-size: 15px;
    line-height: 1.7;
  }
  .creation-form {
    padding: 28px;
    background: var(--omf-color-surface);
    border: 1px solid var(--omf-color-border);
    border-radius: 14px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
  }
  .note {
    font-size: 12px;
    color: var(--omf-color-text-muted);
    margin-top: 20px;
  }
`
const Create: NextPage = () => {
  const { t, i18n } = useTranslation()
  const router = useRouter()
  const [form] = Form.useForm()
  const [saving, setSaving] = useState(false)
  const [template, setTemplate] = useState('blank')
  const createdId = useRef<string>()
  const [create] = useFormCreateMutation()
  const [update] = useFormUpdateMutation()
  const { addToast } = useToast()
  const locale = i18n.language.replace('-', '_')
  const language = normalizeLanguage(locale)
  const choose = (id: string) => {
    setTemplate(id)
    form.setFieldsValue({ title: id === 'blank' ? '' : t(`workspace:${id}Title`) })
  }
  useEffect(() => {
    if (router.isReady && formTemplates.some((item) => item.id === router.query.template))
      choose(router.query.template as string)
  }, [router.isReady, router.query.template])

  const save = async ({ title }: { title: string }) => {
    if (saving) return
    setSaving(true)
    try {
      if (!createdId.current) {
        const result = await create({
          variables: {
            form: {
              title: title.trim(),
              language,
              layout: 'card',
              isLive: false,
              showFooter: true,
              anonymousSubmission: true,
              endPage: { show: true, title: t('form:submitted'), buttonText: t('form:restart') },
            },
          },
        })
        if (!result.data?.form?.id) throw new Error(t('workspace:createError'))
        createdId.current = result.data.form.id
      }
      const fields = templateFields(template, t)
      if (fields.length)
        await update({
          variables: { form: { id: createdId.current, title: title.trim(), fields } },
        })
      addToast({ type: 'success', title: t('workspace:draftReady') })
      await router.replace(`/admin/forms/${createdId.current}`)
    } catch (error) {
      addToast({
        type: 'error',
        title: createdId.current ? t('workspace:templateError') : t('form:creationError'),
        description: error instanceof Error ? error.message : t('workspace:tryAgain'),
      })
    } finally {
      setSaving(false)
    }
  }
  return (
    <AdminStructure
      selected="forms"
      padded={false}
      breadcrumbs={[
        { href: '/admin/forms', name: t('workspace:myForms') },
        { name: t('workspace:newForm') },
      ]}
    >
      <CreateCanvas>
        <span className="eyebrow">{t('workspace:createEyebrow')}</span>
        <h1>{t('workspace:createTitle')}</h1>
        <p className="intro">{t('workspace:createDescription')}</p>
        <fieldset
          disabled={saving || !!createdId.current}
          style={{ border: 0, padding: 0, minWidth: 0 }}
        >
          <TemplateChooser value={template} onChange={choose} />
        </fieldset>
        <Form
          name="create-form"
          id="create-form"
          form={form}
          layout="vertical"
          onFinish={save}
          className="creation-form"
        >
          <Form.Item
            label={t('workspace:formName')}
            name="title"
            rules={[{ required: true, whitespace: true, message: t('workspace:nameRequired') }]}
          >
            <Input
              placeholder={t('workspace:namePlaceholder')}
              maxLength={200}
              autoComplete="off"
              disabled={saving}
            />
          </Form.Item>
          <div className="actions">
            <Button type="submit" loading={saving}>
              {t('workspace:createAndEdit')}
            </Button>
            <Button variant="ghost" disabled={saving} onClick={() => router.push('/admin/forms')}>
              {t('workspace:back')}
            </Button>
          </div>
          <p className="note">{t('workspace:draftNote')}</p>
        </Form>
      </CreateCanvas>
    </AdminStructure>
  )
}
export default withAuth(Create, ['admin', 'user'])
