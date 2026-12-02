export default function FormField({
  label, name, value, onChange, error, type = 'text', autoComplete, multiline, maxLength, required,
}) {
  const id = `order-${name}`
  const errorId = `${id}-error`
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className={`form-field${multiline ? ' form-field--wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <Control
        {...(multiline ? { rows: 4 } : { type, autoComplete })}
        className="form-field__control"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <p className="form-field__error" id={errorId}>{error}</p>}
    </div>
  )
}
