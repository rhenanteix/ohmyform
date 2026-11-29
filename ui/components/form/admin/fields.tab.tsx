import { Form, Modal } from 'antd'
import { FormInstance } from 'antd/lib/form'
import React, { useCallback, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { FormFieldFragment } from '../../../graphql/fragment/form.fragment'
import { fieldTypes } from '../types'
import { FieldCard } from './field.card'
import { Button, Input } from 'src/components/primitives'

const Picker = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
  button {
    border: 1px solid var(--omf-color-border);
    border-radius: 10px;
    padding: 16px;
    background: var(--omf-color-surface);
    color: var(--omf-color-text-primary);
    text-align: left;
    cursor: pointer;
  }
  button:hover {
    background: var(--omf-color-primary-50);
    border-color: var(--omf-color-primary-400);
  }
  span {
    display: inline-grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 6px;
    background: var(--omf-color-surface-secondary);
    margin-right: 10px;
    font-weight: 600;
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`
const icons = {
  textfield: 'Aa',
  textarea: '¶',
  email: '@',
  number: '#',
  radio: '◉',
  checkbox: '☑',
  dropdown: '⌄',
  rating: '☆',
  date: '▦',
  yes_no: '✓',
  link: '↗',
  slider: '↔',
  location: '⌖',
  hidden: '…',
}
export const FieldsTab: React.FC<{
  form: FormInstance
  fields: FormFieldFragment[]
  onChangeFields: (fields: FormFieldFragment[]) => void
}> = (props) => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [touchIndex, setTouchIndex] = useState<number | null>(null)
  const touchStartY = useRef<number>(0)
  const touchOffsetY = useRef<number>(0)
  const sync = () => props.onChangeFields(props.form.getFieldValue(['form', 'fields']) || [])
  const reorder = useCallback(
    (list: unknown[], startIndex: number, endIndex: number) => {
      const result = Array.from(list)
      const [removed] = result.splice(startIndex, 1)
      result.splice(endIndex, 0, removed)
      return result
    },
    []
  )
  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(index))
  }, [])
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }, [])
  const handleDrop = useCallback(
    (e: React.DragEvent, endIndex: number) => {
      e.preventDefault()
      const startIndex = draggedIndex
      if (startIndex === null || startIndex === endIndex) {
        setDraggedIndex(null)
        return
      }
      const fields = props.fields
      const reordered = reorder(fields, startIndex, endIndex) as FormFieldFragment[]
      props.onChangeFields(reordered)
      setDraggedIndex(null)
    },
    [
      draggedIndex,
      props.fields,
      props.onChangeFields,
      reorder,
    ]
  )
  const handleDragEnd = useCallback(() => {
    setDraggedIndex(null)
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent, index: number) => {
    setTouchIndex(index)
    touchStartY.current = e.touches[0].clientY
    touchOffsetY.current = 0
    e.stopPropagation()
  }, [])

  const handleTouchMove = useCallback(
    (e: React.TouchEvent, index: number, fields: unknown[]) => {
      const currentY = e.touches[0].clientY
      const delta = currentY - touchStartY.current
      touchOffsetY.current = delta

      const cardHeight = 220
      const move = Math.round(delta / cardHeight)
      const targetIndex = index + move

      if (targetIndex < 0 || targetIndex >= fields.length) return

      const reordered = reorder(fields, index, targetIndex) as FormFieldFragment[]
      props.onChangeFields(reordered)
      touchStartY.current = currentY
    },
    [props.onChangeFields, reorder]
  )

  const handleTouchEnd = useCallback(() => {
    setTouchIndex(null)
    touchOffsetY.current = 0
  }, [])
  return (
    <Form.List name={['form', 'fields']}>
      {(fields, { add, remove, move }) => (
        <>
          {!fields.length && (
            <div
              style={{
                padding: '40px 24px',
                textAlign: 'center',
                border: '1px dashed var(--omf-color-border-strong)',
                borderRadius: 14,
                marginBottom: 20,
              }}
            >
              <span
                style={{ fontSize: 36, color: 'var(--omf-color-primary-600)' }}
                aria-hidden="true"
              >
                ✎
              </span>
              <h3 style={{ margin: '16px 0 8px' }}>{t('workspace:questionEmpty')}</h3>
              <p style={{ color: 'var(--omf-color-text-secondary)' }}>
                {t('workspace:questionEmptyDesc')}
              </p>
            </div>
          )}
          {fields.map((field, index) => {
            const isTouchDragging = touchIndex === index
            return (
              <div
                key={field.key}
                style={{
                  marginBottom: 20,
                  transform: isTouchDragging ? `translateY(${touchOffsetY.current}px)` : 'none',
                  transition: isTouchDragging ? 'none' : 'transform 150ms ease',
                }}
                onDragOver={(e) => handleDragOver(e)}
                onDrop={(e) => handleDrop(e, index)}
                onTouchStart={(e) => handleTouchStart(e, index)}
                onTouchMove={(e) => handleTouchMove(e, index, fields)}
                onTouchEnd={handleTouchEnd}
              >
                <FieldCard
                  form={props.form}
                  field={field}
                  index={index}
                  fields={props.fields}
                  onChangeFields={props.onChangeFields}
                  draggable={true}
                  isDragging={draggedIndex === index || isTouchDragging}
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragEnd={handleDragEnd}
                  remove={(i) => {
                    remove(i)
                    sync()
                  }}
                  move={(from, to) => {
                    move(from, to)
                    sync()
                  }}
                />
              </div>
            )
          })}
          <Button
            variant="outline"
            fullWidth
            onClick={() => {
              setSearch('')
              setOpen(true)
            }}
          >
            {t('workspace:addQuestion')}
          </Button>
          <Modal
            title={t('workspace:questionPicker')}
            visible={open}
            onCancel={() => setOpen(false)}
            footer={null}
            width={620}
            destroyOnClose
          >
            <Input
              label={t('workspace:searchQuestion')}
              placeholder={t('workspace:questionPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Picker>
              {Object.keys(fieldTypes)
                .filter((type) =>
                  t(`type:${type}.name`).toLowerCase().includes(search.toLowerCase())
                )
                .map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      add({
                        id: `NEW-${Date.now()}`,
                        type,
                        title: '',
                        description: '',
                        required: false,
                        options: [],
                        logic: [],
                      })
                      sync()
                      setOpen(false)
                    }}
                  >
                    <span aria-hidden="true">{icons[type]}</span>
                    {t(`type:${type}.name`)}
                  </button>
                ))}
            </Picker>
          </Modal>
        </>
      )}
    </Form.List>
  )
}
