import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import { categoryLabels } from '../data/categories.js'

export default function CatalogControls({
  query, category, material, materials, sortType,
  onSearchChange, onCategoryChange, onMaterialChange, onSortChange, onReset,
}) {
  return (
    <form className="catalog-controls" role="search" aria-label="Поиск по каталогу" onSubmit={(event) => event.preventDefault()}>
      <TextField
        id="catalog-query" className="catalog-query" label="Найти по названию" type="search" name="query"
        value={query} onChange={(event) => onSearchChange(event.target.value)} size="small"
      />
      <FormControl size="small">
        <InputLabel id="catalog-category-label">Категория</InputLabel>
        <Select labelId="catalog-category-label" id="catalog-category" name="category" label="Категория" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <MenuItem value="all">Все товары</MenuItem>
          <MenuItem value="decor">Весь декор</MenuItem>
          {Object.entries(categoryLabels).map(([id, label]) => <MenuItem key={id} value={id}>{label}</MenuItem>)}
        </Select>
      </FormControl>
      {materials.length > 0 && (
        <FormControl size="small">
          <InputLabel id="catalog-material-label">Хвоя</InputLabel>
          <Select labelId="catalog-material-label" id="catalog-material" name="material" label="Хвоя" value={material || 'all'} onChange={(event) => onMaterialChange(event.target.value === 'all' ? '' : event.target.value)}>
            <MenuItem value="all">Любая</MenuItem>
            {materials.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
          </Select>
        </FormControl>
      )}
      <FormControl size="small">
        <InputLabel id="catalog-sort-label">Сортировка</InputLabel>
        <Select labelId="catalog-sort-label" id="catalog-sort" name="sort" label="Сортировка" value={sortType} onChange={(event) => onSortChange(event.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию</MenuItem>
        </Select>
      </FormControl>
      <Button className="catalog-reset" type="button" variant="outlined" onClick={onReset}>Сбросить</Button>
    </form>
  )
}
