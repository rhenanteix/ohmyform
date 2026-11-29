import { message } from 'antd'
import { useCallback, useState } from 'react'
import { SubmissionFragment } from '../../../graphql/fragment/submission.fragment'
import { useFormQuery } from '../../../graphql/query/form.query'
import { useSubmissionPagerImperativeQuery } from '../../../graphql/query/submission.pager.query'
import { fieldTypes } from '../types'

interface Props {
  form: string
  trigger: (open: () => any, loading: boolean) => JSX.Element
}

const BOM = '\uFEFF'

const escapeCsv = (value: unknown): string => {
  if (value === null || value === undefined) return ''
  const text = String(value)
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

export const ExportSubmissionAction: React.FC<Props> = (props) => {
  const [loading, setLoading] = useState(false)

  const form = useFormQuery({
    variables: {
      id: props.form,
    },
  })

  const getSubmissions = useSubmissionPagerImperativeQuery()

  const exportSubmissions = useCallback(async () => {
    if (loading) {
      return
    }

    setLoading(true)

    try {
      const orderedFields = (form.data?.form.fields || [])
        .map((field) => field)
        .sort((a, b) => (a.idx ?? 0) - (b.idx ?? 0))

      const header = [
        'Submission ID',
        'Created',
        'Last Change',
        'Country',
        'City',
        'User Agent',
        'Device',
        ...orderedFields.map((field) => `${field.title} (${field.type})`),
      ]

      const buildRow = (data: SubmissionFragment): string[] => {
        const row: string[] = [
          data.id,
          data.created,
          data.lastModified,
          data.geoLocation.country,
          data.geoLocation.city,
          data.device.type,
          data.device.name,
        ]

        orderedFields.forEach((formField) => {
          const field = data.fields.find((submission) => submission.field?.id === formField.id)
          try {
            row.push(fieldTypes[field.type]?.stringifyValue(field.value) ?? '')
          } catch {
            row.push('')
          }
        })

        return row
      }

      const rows: string[][] = []

      const firstPage = await getSubmissions({
        form: props.form,
        limit: 50,
        start: 0,
      })

      firstPage.data.pager.entries.forEach((row) => {
        rows.push(buildRow(row))
      })

      const pages = Math.ceil(firstPage.data.pager.total / 50)
      for (let page = 1; page < pages; page++) {
        const next = await getSubmissions({
          form: props.form,
          limit: 50,
          start: page * 50,
        })
        next.data.pager.entries.forEach((row) => {
          rows.push(buildRow(row))
        })
      }

      const csvLines = [header.map(escapeCsv).join(','), ...rows.map((row) => row.map(escapeCsv).join(','))]
      const csvContent = BOM + csvLines.join('\n')

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      link.href = window.URL.createObjectURL(blob)
      link.download = 'submissions.csv'
      link.click()
    } catch (e) {
      console.log('error', e)
      void message.error({
        content: 'Failed to generate export',
      })
    }
    setLoading(false)
  }, [form, getSubmissions, props.form, setLoading, loading])

  return props.trigger(() => exportSubmissions(), loading)
}
