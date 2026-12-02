import Box from '@mui/material/Box'
import { categoryLabels } from '../data/categories.js'
import { filterProductsByCategory } from '../utils/productUtils.js'

const categories = { all: 'Все товары', trees: 'Ёлки', snow: 'Со снегом', led: 'С огнями', ...Object.fromEntries(Object.entries(categoryLabels).filter(([id]) => id !== 'trees')) }

export default function CatalogControls({ products, query, category, material, materials, sortType,
  onSearchChange, onCategoryChange, onMaterialChange, onSortChange, onReset }) {
  return (
    <aside className="catalog-filters">
      <Box component="form" className="catalog-tools" id="catalog-tools" role="search" onSubmit={(event) => event.preventDefault()} onReset={onReset}>
        <div className="field"><label htmlFor="tree-search">Найти товар</label>
          <input id="tree-search" name="search" type="search" placeholder="Название, хвоя, высота…" value={query} onChange={(event) => onSearchChange(event.target.value)} />
        </div>
        {materials.length > 0 && <div className="field"><label htmlFor="tree-material">Хвоя</label>
          <select id="tree-material" name="material" value={material} onChange={(event) => onMaterialChange(event.target.value)}>
            <option value="">Любая</option>{materials.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>}
        <div className="field"><label htmlFor="tree-sort">Порядок</label>
          <select id="tree-sort" name="sort" value={sortType} onChange={(event) => onSortChange(event.target.value)}>
            <option value="default">По коллекции</option><option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option><option value="title-asc">По названию</option>
          </select>
        </div>
        <button className="button" type="reset">Сбросить выбор</button>
      </Box>
      <h2>Категории</h2>
      <div className="mood-group">
        {Object.entries(categories).map(([id, label]) => (
          <button type="button" key={id} data-category={id} aria-pressed={category === id} onClick={() => onCategoryChange(id)}>
            {label} <span>{filterProductsByCategory(products, id).length}</span>
          </button>
        ))}
      </div>
    </aside>
  )
}
