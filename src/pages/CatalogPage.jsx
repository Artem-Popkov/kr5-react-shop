import { useEffect, useState } from 'react'
import CatalogControls from '../components/CatalogControls.jsx'
import Header from '../components/Header.jsx'
import ProductList from '../components/ProductList.jsx'
import { products } from '../data/products.js'
import { readStorage, writeStorage } from '../utils/browserStorage.js'
import { getPreparedProducts } from '../utils/productUtils.js'

const materials = [...new Set(products.map((product) => product.material).filter(Boolean))]
const countKey = 'porazaelkoy-added-count'

export default function CatalogPage({ children }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [material, setMaterial] = useState('')
  const [sortType, setSortType] = useState('default')
  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = readStorage(countKey)
    return Number.isSafeInteger(savedCount) && savedCount >= 0 ? savedCount : 0
  })

  useEffect(() => {
    writeStorage(countKey, addedCount)
  }, [addedCount])

  const availableMaterials = category === 'all' || category === 'trees' ? materials : []
  const visibleProducts = getPreparedProducts(products, { query, category, material, sortType })

  function changeCategory(value) {
    setCategory(value)
    if (value !== 'all' && value !== 'trees') setMaterial('')
  }

  function openSection(value) {
    setQuery('')
    setMaterial('')
    setCategory(value)
  }

  function resetFilters() {
    openSection('all')
    setSortType('default')
  }

  return (
    <>
      <a className="skip-link" href="#catalog">К каталогу</a>
      <Header addedCount={addedCount} onSectionSelect={openSection} />
      <main className="shell catalog" id="catalog" tabIndex={-1}>
        <div className="page-heading">
          <h1>Ёлки и декор</h1>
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
        <p className="catalog-count" id="catalog-results" role="status" tabIndex={-1}>
          Найдено {visibleProducts.length} из {products.length}
        </p>
        <ProductList products={visibleProducts} onAdd={() => setAddedCount((count) => count + 1)} />
        {children}
      </main>
    </>
  )
}
