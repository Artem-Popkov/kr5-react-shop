export default function QuantityStepper({ value, onChange, label, max = 99 }) {
  return (
    <div className="bag-stepper">
      <button type="button" aria-label={label ? `Уменьшить количество: ${label}` : 'Уменьшить количество'} disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <output>{value}</output>
      <button type="button" aria-label={label ? `Увеличить количество: ${label}` : 'Увеличить количество'} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}
