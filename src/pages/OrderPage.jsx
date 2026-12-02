import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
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
    <Paper component="section" elevation={0} className="order-page" aria-labelledby="order-title" sx={{ bgcolor: 'shop.panel' }}>
      <h1 id="order-title">Заявка на консультацию</h1>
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
        <Stack className="order-actions" direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
          <Button className="order-submit" variant="contained" type="submit">Отправить заявку</Button>
          <Button className="catalog-reset" variant="outlined" type="button" onClick={clearDraft}>Очистить черновик</Button>
        </Stack>
        {submission === 'success' && <Alert className="order-message" severity="success" role="status">Заявка принята. Спасибо!</Alert>}
        {Object.keys(errors).length > 0 && <Alert className="order-message" severity="error">Проверьте выделенные поля.</Alert>}
      </form>
    </Paper>
  )
}
