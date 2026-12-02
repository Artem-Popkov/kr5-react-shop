import { useEffect, useState } from 'react'
import { goRequest } from '../api/pickupApi.js'

export default function AddressSuggestions({ id, label, name, value, onChange, onSelect, endpoint, city, maxLength, ...inputProps }) {
  const [active, setActive] = useState(false)
  const [result, setResult] = useState(null)
  const query = value.trim()
  const suggestions = result?.query === query && result.city === city ? result.items : []

  useEffect(() => {
    if (!active || !endpoint || query.length < (city === undefined ? 2 : 3) || city === '') return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const items = await goRequest(endpoint, { params: city === undefined ? { q: query } : { city, q: query }, signal: controller.signal })
        if (!controller.signal.aborted && Array.isArray(items)) setResult({ query, city, items })
      } catch { /* The field remains available for manual entry. */ }
    }, 350)
    return () => { clearTimeout(timer); controller.abort() }
  }, [active, city, endpoint, query])

  return (
    <div className="field" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(false) }}
      onKeyDown={(event) => { if (event.key === 'Escape') setActive(false) }}>
      <label htmlFor={id}>{label}</label>
      <input {...inputProps} id={id} name={name} value={value} maxLength={maxLength} onChange={(event) => { setActive(true); onChange(event) }} />
      {active && suggestions.length > 0 && <div className="address-dropdown">
        <ul aria-label={`Подсказки — ${label}`}>{suggestions.map((item, index) => <li key={`${item}:${index}`}>
          <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => {
            onSelect(name, item)
            setActive(false)
            document.getElementById(id)?.focus({ preventScroll: true })
          }}>{item}</button>
        </li>)}</ul>
      </div>}
    </div>
  )
}
