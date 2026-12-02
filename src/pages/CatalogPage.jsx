import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductList from '../components/ProductList.jsx'
import ProductRequestStatus from '../components/ProductRequestStatus.jsx'
import { categoryLabels } from '../data/categories.js'
import { useProductRequest } from '../hooks/useProductRequest.js'
import { getPreparedProducts } from '../utils/productUtils.js'

function CatalogResults({ products, search }) {
  const params = new URLSearchParams(search)
  const initialCategory = params.get('category')
  const [query, setQuery] = useState(params.get('q') || '')
  const [category, setCategory] = useState(['snow', 'led', ...Object.keys(categoryLabels)].includes(initialCategory) ? initialCategory : 'all')
  const [material, setMaterial] = useState('')
  const [sortType, setSortType] = useState('default')
  const showMaterials = ['all', 'trees', 'snow', 'led'].includes(category)
  const materials = showMaterials ? [...new Set(products.map((p) => p.material).filter(Boolean))] : []
  const visible = getPreparedProducts(products, { query, category, material: showMaterials ? material : '', sortType })

  function reset() {
    setQuery('')
    setCategory('all')
    setMaterial('')
    setSortType('default')
  }

  return (
    <div className="shell catalog-layout section">
      <CatalogControls products={products} query={query} category={category} material={material} materials={materials} sortType={sortType}
        onSearchChange={setQuery} onCategoryChange={setCategory} onMaterialChange={setMaterial} onSortChange={setSortType} onReset={reset} />
      <div><section id="collection" aria-label="Каталог товаров">
        <p id="catalog-count" role="status">Найдено {visible.length} из {products.length} товаров</p>
        <ProductList products={visible} />
      </section></div>
    </div>
  )
}

export default function CatalogPage() {
  const { search } = useLocation()
  const { data: products, isLoading, error, retry } = useProductRequest(getProducts)
  return (
    <>
      <section className="shell page-heading"><h1>Ёлки и декор</h1><p className="lead">Искусственные ёлки, гирлянды и украшения для дома.</p></section>
      {isLoading || error ? <div className="shell section"><ProductRequestStatus isLoading={isLoading} retry={retry} loadingText="Загружаем каталог…" /></div>
        : <CatalogResults key={search} products={products} search={search} />}
    </>
  )
}
