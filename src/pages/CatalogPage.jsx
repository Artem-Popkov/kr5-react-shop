import { useState } from 'react'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductList from '../components/ProductList.jsx'
import { products } from '../data/products.js'
import { getPreparedProducts } from '../utils/productUtils.js'

const materials = [...new Set(products.map((product) => product.material).filter(Boolean))]

export default function CatalogPage({ onAdd }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [material, setMaterial] = useState('')
  const [sortType, setSortType] = useState('default')

  const availableMaterials = category === 'all' || category === 'trees' ? materials : []
  const visibleProducts = getPreparedProducts(products, { query, category, material, sortType })

  function changeCategory(value) {
    setCategory(value)
    if (value !== 'all' && value !== 'trees') setMaterial('')
  }

  function resetFilters() {
    setQuery('')
    setCategory('all')
    setMaterial('')
    setSortType('default')
  }

  return (
    <section aria-labelledby="catalog-title">
      <div className="page-heading">
        <h1 id="catalog-title">Ёлки и декор</h1>
        <p>Искусственные ёлки, гирлянды и украшения для дома.</p>
      </div>
      <CatalogControls
        query={query}
        category={category}
        material={material}
        materials={availableMaterials}
        sortType={sortType}
        onSearchChange={setQuery}
        onCategoryChange={changeCategory}
        onMaterialChange={setMaterial}
        onSortChange={setSortType}
        onReset={resetFilters}
      />
      <p className="catalog-count" id="catalog-results" role="status">
        Найдено {visibleProducts.length} из {products.length}
      </p>
      <ProductList products={visibleProducts} onAdd={onAdd} />
    </section>
  )
}
