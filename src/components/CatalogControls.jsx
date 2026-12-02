import { categoryLabels } from '../data/categories.js'

export default function CatalogControls({
  query, category, material, materials, sortType,
  onSearchChange, onCategoryChange, onMaterialChange, onSortChange, onReset,
}) {
  return (
    <form className="catalog-controls" role="search" aria-label="Поиск по каталогу" onSubmit={(event) => event.preventDefault()}>
      <label>
        <span>Найти по названию</span>
        <input type="search" name="query" value={query} onChange={(event) => onSearchChange(event.target.value)} />
      </label>
      <label>
        <span>Категория</span>
        <select name="category" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">Все товары</option>
          <option value="trees">{categoryLabels.trees}</option>
          <option value="decor">Весь декор</option>
          {Object.entries(categoryLabels).filter(([id]) => id !== 'trees').map(([id, label]) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
      </label>
      {materials.length > 0 && (
        <label>
          <span>Хвоя</span>
          <select name="material" value={material} onChange={(event) => onMaterialChange(event.target.value)}>
            <option value="">Любая</option>
            {materials.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
      )}
      <label>
        <span>Сортировка</span>
        <select name="sort" value={sortType} onChange={(event) => onSortChange(event.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">По названию</option>
        </select>
      </label>
      <button className="catalog-reset" type="button" onClick={onReset}>Сбросить</button>
    </form>
  )
}
