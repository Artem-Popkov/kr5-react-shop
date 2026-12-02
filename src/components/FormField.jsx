import TextField from '@mui/material/TextField'

export default function FormField({
  label, name, value, onChange, error, type = 'text', autoComplete, multiline, maxLength, required,
}) {
  return (
    <TextField
      className={multiline ? 'form-field form-field--wide' : 'form-field'}
      id={`order-${name}`}
      name={name}
      label={label}
      type={type}
      autoComplete={autoComplete}
      multiline={multiline}
      rows={multiline ? 4 : undefined}
      slotProps={{ htmlInput: { maxLength } }}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error}
      required={required}
      fullWidth
    />
  )
}
