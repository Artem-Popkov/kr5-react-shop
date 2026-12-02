import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import { useProductRequest } from '../hooks/useProductRequest.js'
import { formatProductPrice, searchProducts } from '../utils/productUtils.js'
import { availableVariants, productUrl } from '../utils/shop.js'
import StoreDialog from './StoreDialog.jsx'

const guides = [
  { title: 'Как выбрать тип хвои', to: '/guide#tree-types', description: 'Литые иголки объёмные, у ПВХ они плоские и мягкие. В смешанной кроне сочетаются оба материала.', material: 'литая литые ПВХ комбинированная смешанная тип хвои ветки' },
  { title: 'Какая у ёлки подставка', to: '/guide#tree-stand', description: 'Подставки бывают пластиковыми и металлическими. При выборе проверьте ширину ножек и способ крепления ствола.', material: 'ножки основание подставка пластиковая металлическая крепление' },
  { title: 'Подбор по комнате', to: '/guide#room', description: 'Подберите высоту и диаметр под свободное место.', material: 'размер высота ширина потолок диаметр' },
]
const sections = [
  ['Каталог ёлок', '/catalog'], ['Ёлки со снегом', '/catalog?category=snow'], ['Ёлки с огнями', '/catalog?category=led'],
  ['Доставка', '/delivery'], ['Контакты', '/contacts'], ['Корзина', '/cart'], ['Избранное', '/favorites'], ['Личный кабинет', '/account'],
].map(([title, to]) => ({ title, to }))

export default function ShopSearch({ close }) {
  const [query, setQuery] = useState('')
  const { data, isLoading, error } = useProductRequest(getProducts)
  const products = searchProducts(data ?? [], query)
  const groups = [
    ['Ответы на вопросы', searchProducts(guides, query)],
    ['Модели', products.filter((p) => p.variants).map((p) => ({
      title: p.title, to: productUrl(p), description: `${p.material} хвоя · ${availableVariants(p).map(({ height }) => height).join(' / ')} см`,
    }))],
    ['Украшения и декор', products.filter((p) => !p.variants).map((p) => ({
      title: p.title, to: productUrl(p), description: `${p.description} · ${formatProductPrice(p.price)}`,
    }))],
    ['Разделы', searchProducts(sections, query)],
  ]

  function chooseSuggestion(event) {
    setQuery(event.currentTarget.textContent)
    document.getElementById('store-query')?.focus()
  }

  return (
    <StoreDialog className="forest-search" heading="Поиск по магазину" aria-labelledby="search-title" onClose={close}>
      <input id="store-query" type="search" aria-label="Поиск товаров и ответов" placeholder="Модель, тип хвои, размер…" data-dialog-focus value={query} onChange={(event) => setQuery(event.target.value)} />
      <div className="search-suggestions">
        {['Литая', 'Со снегом', '180 см'].map((term) => <button key={term} type="button" onClick={chooseSuggestion}>{term}</button>)}
      </div>
      <div className="search-results">
        {query.trim() && (isLoading ? 'Загружаем каталог…' : error ? 'Каталог временно недоступен.' : groups.some(([, entries]) => entries.length)
          ? groups.filter(([, entries]) => entries.length).map(([title, entries]) => <section key={title}>
            <h3>{title}</h3>
            {entries.map((entry) => <Link key={entry.to} to={entry.to} onClick={close}>{entry.title}{entry.description && <small>{entry.description}</small>}</Link>)}
          </section>) : 'Совпадений нет. Попробуйте материал хвои, высоту в сантиметрах или название.')}
      </div>
    </StoreDialog>
  )
}
