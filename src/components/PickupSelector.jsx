import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { carriers, findDirectoryPoints, goRequest, livePickupEnabled, selfPickup } from '../api/pickupApi.js'
import AddressSuggestions from './AddressSuggestions.jsx'

function PickupMap({ origin, points, selected }) {
  const locations = [origin, ...points.map(({ lon, lat }) => [lon, lat])]
  const xs = locations.map(([lon]) => lon)
  const ys = locations.map(([, lat]) => lat)
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
  const span = Math.max(.02, (maxX - minX), (maxY - minY) * 1.8)
  const zoom = Math.min(16, Math.max(3, Math.floor(Math.log2(250 / span))))
  const params = new URLSearchParams({ ll: `${(minX + maxX) / 2},${(minY + maxY) / 2}`, z: zoom,
    pt: locations.map((point, index) => `${point.join(',')}${index ? `,pm2blm${index}` : ',pm2gnm'}`).join('~') })
  if (selected !== null) {
    params.set('rtext', `${[...origin].reverse().join(',')}~${[...locations[selected + 1]].reverse().join(',')}`)
    params.set('rtt', 'pd')
  }
  return <div id="pickup-map">
    <p>{selected === null ? 'На карте — ваш дом и найденные пункты. Выберите адрес в списке, чтобы увидеть путь от дома.' : `Пешком до пункта № ${selected + 1}. Время и длина пути — на карте.`}</p>
    <iframe title="Дом и пункты выдачи на Яндекс Картах" width="100%" height="340" style={{ border: 0, borderRadius: '1rem' }} loading="lazy" src={`https://yandex.ru/map-widget/v1/?${params}`} />
    <a target="_blank" rel="noopener noreferrer" className="text-link" href={`https://yandex.ru/maps/?${params}`}>{selected === null ? 'Открыть карту' : 'Открыть пеший маршрут в Яндекс Картах'}</a>
  </div>
}

export default function PickupSelector({ fields, onChange, update }) {
  const { deliveryMethod: method, deliveryCity: city, homeAddress: street, deliveryPoint } = fields
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('')
  const [selected, setSelected] = useState(null)
  const controller = useRef(null)
  useEffect(() => () => controller.current?.abort(), [])

  function changeField(name, value) {
    controller.current?.abort()
    setResult(null)
    setStatus('')
    setSelected(null)
    update({ [name]: value, deliveryPoint: '' })
  }

  function changeAddress(event) {
    changeField(event.target.name, event.target.value)
  }

  async function search() {
    controller.current?.abort()
    const request = new AbortController()
    controller.current = request
    const { signal } = request
    setResult(null)
    setSelected(null)
    if (!city.trim() || !street.trim()) {
      setStatus('Укажите город и улицу.')
      return
    }
    setStatus('Ищем пункты…')
    let data
    let liveUnavailable = false
    if (livePickupEnabled) {
      try {
        data = await goRequest('pickup-points', { params: { method, city, address: street }, signal })
      } catch {
        if (signal.aborted) return
        liveUnavailable = true
      }
    }
    try {
      const points = data?.points ?? await findDirectoryPoints(method, city, street)
      if (signal.aborted) return
      setResult({ points, origin: data?.origin })
      if (!points.length) {
        setStatus(liveUnavailable ? 'Адресный сервис не нашёл дом или временно недоступен. Укажите пункт вручную.' : 'Совпадений нет. Укажите пункт вручную или откройте сайт перевозчика.')
      } else {
        setStatus(data ? `Расстояние по прямой от дома: ${data.house}` : 'Подходящие пункты из сохранённого справочника.')
      }
    } catch { if (!signal.aborted) setStatus('Справочник недоступен. Укажите пункт вручную.') }
  }

  return <fieldset className="order-delivery">
    <legend>03 / Способ получения</legend>
    <div className="field"><label htmlFor="delivery-method">Как вы хотите получить ёлку?</label>
      <select id="delivery-method" name="deliveryMethod" required value={method} onChange={changeAddress}>
        <option value="">Выберите способ</option>{Object.entries(carriers).map(([id, entry]) => <option key={id} value={id}>{entry.label}</option>)}
      </select>
    </div>
    {method === 'pickup' ? <div id="delivery-pickup"><p>{selfPickup}</p><Link className="text-link" to="/contacts#location">Посмотреть на карте</Link></div>
      : method && <div id="delivery-address">
        <div className="form-grid delivery-address-grid">
          <AddressSuggestions id="delivery-city" label="Город" name="deliveryCity" value={city} onChange={changeAddress} onSelect={changeField} endpoint={livePickupEnabled ? 'city-suggestions' : undefined} autoComplete="address-level2" maxLength={100} required />
          <AddressSuggestions id="home-address" label={livePickupEnabled ? 'Улица и дом' : 'Поиск пункта по улице'} name="homeAddress" value={street} onChange={changeAddress} onSelect={changeField} endpoint={livePickupEnabled ? 'address-suggestions' : undefined} city={city.trim()} autoComplete="off" maxLength={160} />
        </div>
        <div id="nearby-actions">
          <button className="button" id="find-nearby" type="button" onClick={search}>{livePickupEnabled ? 'Найти ближайшие пункты' : 'Найти пункты'}</button>
          {livePickupEnabled && <p className="small">Адресные подсказки — Photon. Данные карты — <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>.</p>}
        </div>
        <p className="small" id="pickup-point-status" role="status">{status}</p>
        {result?.points.length > 0 && <ul id="pickup-point-results" aria-label="Найденные пункты">
          {result.points.map((point, index) => {
            const address = point.city ? `${point.city}, ${point.address}` : point.address
            const label = point.code && !address.endsWith(`Отделение ${point.code}`) ? `${address} · ${point.code}` : address
            return <li key={`${label}:${index}`}><button type="button" aria-pressed={selected === index} onClick={() => {
              update({ deliveryPoint: label }); setSelected(index); setStatus(`Выбран пункт: ${label}`)
            }}>{index + 1}. {label}{point.meters !== undefined ? ` · ${point.meters} м` : ''}</button></li>
          })}
        </ul>}
        {result?.origin && result.points.length > 0 && <PickupMap origin={result.origin} points={result.points} selected={selected} />}
        <div className="field"><label htmlFor="delivery-point">Адрес или индекс пункта</label>
          <input id="delivery-point" name="deliveryPoint" value={deliveryPoint} onChange={(event) => {
            onChange(event)
            setSelected(null)
          }} required maxLength={180} aria-describedby="delivery-point-help" />
        </div>
        <p className="small" id="delivery-point-help">Выбранный пункт появится здесь. Его также можно указать вручную.</p>
        <a className="text-link" href={carriers[method].href} target="_blank" rel="noopener noreferrer">{carriers[method].link}</a>
      </div>}
  </fieldset>
}
