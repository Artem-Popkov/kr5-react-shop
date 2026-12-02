export function validateOrderForm(formData, { phoneRequired = true } = {}) {
  const errors = {}
  const name = formData.name.trim()
  const email = formData.email.trim()
  const phone = formData.phone.trim()
  const comment = formData.comment.trim()

  if (name.length < 2) errors.name = 'Введите имя из двух или более символов.'
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    errors.email = 'Введите электронную почту в формате name@example.ru.'
  }
  if ((phoneRequired || phone) && (!/^\+?[\d\s()-]+$/.test(phone) || phone.replace(/\D/g, '').length < 6)) {
    errors.phone = 'Введите номер телефона, в котором не меньше шести цифр.'
  }
  if (comment && comment.length < 10) {
    errors.comment = 'Введите комментарий от 10 символов или оставьте поле пустым.'
  }

  return errors
}
