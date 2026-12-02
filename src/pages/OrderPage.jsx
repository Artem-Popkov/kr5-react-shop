import { useEffect, useState } from 'react'
import FormField from '../components/FormField.jsx'
import { readStorage, writeStorage } from '../utils/browserStorage.js'
import { validateOrderForm } from '../utils/formValidation.js'

const draftKey = 'porazaelkoy-order-draft'
const fields = [
  { name: 'name', label: 'Имя', autoComplete: 'given-name', maxLength: 80, required: true },
  { name: 'email', label: 'Электронная почта', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
  { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel', maxLength: 30, required: true },
  { name: 'comment', label: 'Пожелания (необязательно)', multiline: true, maxLength: 1000 },
]
const emptyForm = Object.fromEntries(fields.map(({ name }) => [name, '']))

function loadDraft() {
  const saved = readStorage(draftKey)
  return Object.fromEntries(fields.map(({ name, maxLength }) => {
    const value = saved?.[name]
    return [name, typeof value === 'string' ? value.slice(0, maxLength) : '']
  }))
}

export default function OrderPage() {
  const [formData, setFormData] = useState(loadDraft)
  const [submission, setSubmission] = useState('idle')
  const errors = submission === 'invalid' ? validateOrderForm(formData) : {}

  useEffect(() => {
    const hasDraft = fields.some(({ name }) => formData[name] !== '')
    writeStorage(draftKey, hasDraft ? formData : null)
  }, [formData])

  function handleFieldChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    if (submission === 'success') setSubmission('idle')
  }

  function clearDraft() {
    setFormData(emptyForm)
    setSubmission('idle')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const [firstInvalidField] = Object.keys(validateOrderForm(formData))
    if (firstInvalidField) {
      setSubmission('invalid')
      event.currentTarget.elements.namedItem(firstInvalidField)?.focus()
      return
    }
    setFormData(emptyForm)
    setSubmission('success')
  }

  return (
    <section className="order-page" id="order" aria-labelledby="order-title" tabIndex={-1}>
      <h2 id="order-title">Заявка на консультацию</h2>
      <p className="order-page__intro" id="order-draft-help">
        Учебная форма. Черновик сохраняется в этом браузере.
      </p>
      <form className="order-form" aria-labelledby="order-title" aria-describedby="order-draft-help" onSubmit={handleSubmit} noValidate>
        <div className="order-fields">
          {fields.map((field) => (
            <FormField
              {...field}
              key={field.name}
              value={formData[field.name]}
              error={errors[field.name]}
              onChange={handleFieldChange}
            />
          ))}
        </div>
        <div className="order-actions">
          <button className="order-submit" type="submit">Отправить заявку</button>
          <button className="catalog-reset" type="button" onClick={clearDraft}>Очистить черновик</button>
        </div>
        <p className="order-message" role="status">
          {submission === 'success' && 'Заявка принята. Спасибо!'}
          {Object.keys(errors).length > 0 && 'Проверьте выделенные поля.'}
        </p>
      </form>
    </section>
  )
}
