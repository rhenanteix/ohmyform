import { TFunction } from 'i18next'
import { FormFieldFragment } from '../../../graphql/fragment/form.fragment'

export const formTemplates = [
  {
    id: 'blank',
    icon: '✎',
    name: 'Começar do zero',
    description: 'Uma página em branco para a sua ideia.',
    title: '',
    color: '#faf5ff',
  },
  {
    id: 'feedback',
    icon: '☆',
    name: 'Ouvir meus clientes',
    description: 'Entenda o que funciona e o que pode melhorar.',
    title: 'Como foi sua experiência?',
    color: '#f3e8ff',
  },
  {
    id: 'contact',
    icon: '↗',
    name: 'Receber contatos',
    description: 'Conecte pessoas interessadas ao seu negócio.',
    title: 'Vamos conversar?',
    color: '#e9d5ff',
  },
  {
    id: 'event',
    icon: '☷',
    name: 'Organizar inscrições',
    description: 'Uma forma simples de receber participantes.',
    title: 'Inscreva-se no nosso evento',
    color: '#d8b4fe',
  },
]

export function templateFields(template: string, t?: TFunction): FormFieldFragment[] {
  const questions =
    template === 'feedback'
      ? [
          ['rating', t ? t('workspace:feedbackQuestion') : 'Como você avalia sua experiência?'],
          ['textarea', t ? t('workspace:improveQuestion') : 'O que podemos melhorar?'],
          [
            'email',
            t ? t('workspace:replyQuestion') : 'Quer receber um retorno? Deixe seu e-mail.',
          ],
        ]
      : template === 'contact'
      ? [
          ['textfield', t ? t('workspace:nameQuestion') : 'Como você se chama?'],
          ['email', t ? t('workspace:emailQuestion') : 'Qual é o seu e-mail?'],
          ['textarea', t ? t('workspace:helpQuestion') : 'Como podemos ajudar?'],
        ]
      : template === 'event'
      ? [
          ['textfield', t ? t('workspace:fullNameQuestion') : 'Qual é o seu nome?'],
          [
            'email',
            t ? t('workspace:eventEmailQuestion') : 'Em qual e-mail podemos enviar os detalhes?',
          ],
          [
            'textarea',
            t ? t('workspace:eventNotesQuestion') : 'Tem alguma observação para a organização?',
          ],
        ]
      : []
  return questions.map(([type, title], idx) => ({
    id: `NEW-${Date.now()}-${idx}`,
    idx,
    type,
    title,
    description: '',
    required: idx < 2,
    options: [],
    logic: [],
    defaultValue: null,
  }))
}
