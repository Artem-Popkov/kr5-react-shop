import { getProductPrice, formatProductPrice } from './productUtils.js'

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`
export const productUrl = (product, height) => `/catalog/${product.id}${height ? `?height=${height}` : ''}`

export function availableVariants(product) {
  return (product?.variants ?? []).filter((variant) => variant.available)
}

export function resolveLines(items, products) {
  const models = new Map(products.map((product) => [product.id, product]))
  return items.flatMap((item) => {
    const product = models.get(item.id)
    if (!product?.isAvailable) return []
    const variant = product.variants ? availableVariants(product).find(({ height }) => height === item.height) : null
    if (product.variants && !variant) return []
    const price = getProductPrice({ price: variant?.price ?? product.price, discountPercent: product.discountPercent })
    return [{ ...item, product, price, label: variant ? `${variant.height} см` : product.description }]
  })
}

export function summarizeLines(lines) {
  const total = lines.reduce((sum, line) => sum + line.qty * line.price, 0)
  const gifts = lines.reduce((sum, line) => sum + (['slim', 'elegant'].includes(line.id) ? line.qty : 0), 0)
  return { total, gift: gifts > 0 ? `Гирлянда «Роса», 5 м · ${gifts} шт. в подарок · 0 ₽` : '' }
}

export function describeLine(line) {
  return `${line.product.title} · ${line.label} · ${line.qty} шт. · ${formatProductPrice(line.qty * line.price)}`
}
