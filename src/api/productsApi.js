const productsUrl = `${import.meta.env.BASE_URL}products.json`

export async function getProducts(signal) {
  const response = await fetch(productsUrl, { signal })
  if (!response.ok) throw new Error(`Ошибка загрузки каталога (HTTP ${response.status}).`)

  const products = await response.json()
  if (!Array.isArray(products) || !products.every((product) => (
    typeof product?.id === 'string'
    && typeof product.title === 'string'
    && typeof product.category === 'string'
    && Number.isFinite(product.price)
    && (product.variants === undefined || Array.isArray(product.variants))
  ))) {
    throw new Error('В источнике каталога неверный формат данных.')
  }
  return products
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal)
  return products.find((product) => product.id === productId) ?? null
}
