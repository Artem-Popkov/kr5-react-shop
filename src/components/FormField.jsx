import Box from '@mui/material/Box'

export default function FormField({ label, name, value, onChange, error, multiline, className = '', ...props }) {
  const id = name
  const Control = multiline ? 'textarea' : 'input'
  return (
    <Box className={`field ${className}`}>
      <label htmlFor={id}>{label}</label>
      <Control {...props} id={id} name={name} value={value} onChange={onChange}
        aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
      {error && <small className="shop-order-error" id={`${id}-error`}>{error}</small>}
    </Box>
  )
}
