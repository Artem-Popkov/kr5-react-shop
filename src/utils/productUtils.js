const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatProductPrice(price) {
  return rubles.format(price)
}

function normalizeSearch(value) {
  return value.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е').replace(/\s+/g, ' ')
}

export function searchProducts(products, query) {
  const normalizedQuery = normalizeSearch(query)
  return products.filter((product) => normalizeSearch(product.title).includes(normalizedQuery))
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') return products
  if (category === 'decor') return products.filter((product) => product.category !== 'trees')
  return products.filter((product) => product.category === category)
}

export function getProductPrice({ price, discountPercent = 0 }) {
  const discount = Math.round(price * discountPercent) / 100
  return Math.round((price - discount) * 100) / 100
}

export function sortProducts(products, sortType) {
  switch (sortType) {
    case 'price-asc':
      return [...products].sort((a, b) => getProductPrice(a) - getProductPrice(b))
    case 'price-desc':
      return [...products].sort((a, b) => getProductPrice(b) - getProductPrice(a))
    case 'title-asc':
      return [...products].sort((a, b) => a.title.localeCompare(b.title, 'ru'))
    default:
      return products
  }
}

export function getPreparedProducts(products, { query, category, material, sortType }) {
  const matches = searchProducts(products, query)
  const selectedCategory = filterProductsByCategory(matches, category)
  const selectedMaterial = material ? selectedCategory.filter((product) => product.material === material) : selectedCategory
  return sortProducts(selectedMaterial, sortType)
}
