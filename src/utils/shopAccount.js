import { readStorage } from './browserStorage.js'

const sessionKey = 'porazaelkoy-session'
const userKey = (email) => `porazaelkoy-user:${email}`
const historyKey = (email) => `porazaelkoy-orders:${email}`

export function getSession() {
  try { return sessionStorage.getItem(sessionKey) } catch { return null }
}

export function getAccount(email) {
  return email ? readStorage(userKey(email)) : null
}

export function saveAccount(email, user) {
  localStorage.setItem(userKey(email), JSON.stringify(user))
}

async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: Uint8Array.from(salt), iterations: 600000, hash: 'SHA-256' }, key, 256)
  return Array.from(new Uint8Array(bits)).join(',')
}

export async function signIn({ email, password, name, registering }) {
  const existing = getAccount(email)
  if (registering) {
    if (existing) throw new Error('Кабинет с этой почтой уже есть.')
    if (!name) throw new Error('Введите имя.')
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)))
    const hash = await passwordHash(password, salt)
    if (getAccount(email)) throw new Error('Кабинет с этой почтой уже есть.')
    saveAccount(email, { name, salt, hash })
  } else if (!existing || await passwordHash(password, existing.salt) !== existing.hash) {
    throw new Error('Проверьте почту и пароль.')
  }
  sessionStorage.setItem(sessionKey, email)
}

export function signOut() {
  sessionStorage.removeItem(sessionKey)
}

export function getOrders(email) {
  const orders = readStorage(historyKey(email))
  return Array.isArray(orders) ? orders.filter((order) => order && Array.isArray(order.lines) && Number.isFinite(order.total)) : []
}

export function saveOrder(email, receipt) {
  localStorage.setItem(historyKey(email), JSON.stringify([receipt, ...getOrders(email)]))
}
