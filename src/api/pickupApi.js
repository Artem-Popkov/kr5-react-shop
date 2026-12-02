import { asset } from '../utils/shop.js'

export const livePickupEnabled = import.meta.env.DEV

export async function goRequest(path, { params, signal, items } = {}) {
  const query = params ? `?${new URLSearchParams(params)}` : ''
  const response = await fetch(`/api/${path}${query}`, items
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items }), signal }
    : { signal })
  if (!response.ok) {
    const error = new Error('Сервис временно недоступен.')
    error.status = response.status
    throw error
  }
  return response.json()
}

const postalPoints = [
  { city: 'Москва', address: 'Багратионовский проезд, 1, стр. 1', code: '121087' },
  { city: 'Москва', address: 'ул. Кастанаевская, 25, к. 1', code: '121108' },
  { city: 'Новозыбков', address: 'ул. Коммунистическая, 50', code: '243020' },
]
let directory

function words(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е').match(/[\p{L}\d]+/gu) || []
}

function streetWords(text) {
  const expanded = text.replace(/(^|\s)(ул|пр-т|пр-кт|пер|наб|б-р)\.?(?=\s|$)/giu,
    (_match, space, type) => space + ({ ул: 'улица', 'пр-т': 'проспект', 'пр-кт': 'проспект', пер: 'переулок', наб: 'набережная', 'б-р': 'бульвар' })[type.toLowerCase()])
  return words(expanded)
}

async function cdekPoints() {
  directory ??= fetch(asset('cdek-offices.json')).then((response) => {
    if (!response.ok) throw new Error('Справочник СДЭК недоступен.')
    return response.json()
  }).then((rows) => rows.flatMap(({ Address, Code }) => {
    const comma = Address.indexOf(',')
    if (comma < 0) return []
    return [{ city: Address.slice(0, comma).trim(), address: Address.slice(comma + 1).trim(), code: Code }]
  })).catch((error) => { directory = undefined; throw error })
  return directory
}

export async function findDirectoryPoints(method, city, street) {
  const cityKey = words(city).join(' ')
  const query = streetWords(street)
  if (!cityKey || !query.length) return []
  const points = method === 'cdek' ? await cdekPoints() : postalPoints
  return points.filter((point) => {
    if (words(point.city).join(' ') !== cityKey) return false
    const address = streetWords(point.address)
    return query.every((term) => address.some((word) => word.startsWith(term)))
  }).slice(0, 8)
}

export const carriers = {
  cdek: { label: 'СДЭК', href: 'https://www.cdek.ru/ru/offices/', link: 'Найти пункт на сайте СДЭК' },
  post: { label: 'Почта России', href: 'https://www.pochta.ru/offices', link: 'Найти отделение на сайте Почты России' },
  pickup: { label: 'Самовывоз' },
}
export const selfPickup = 'ТЦ «Горбушка», Москва, ул. Барклая, 8'
