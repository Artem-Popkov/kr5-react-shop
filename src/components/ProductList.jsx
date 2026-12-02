import Alert from '@mui/material/Alert'
import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, onAdd }) {
  if (products.length === 0) {
    return <Alert className="products-empty" severity="info" role="status">Товары не найдены. Измените запрос или сбросьте фильтры.</Alert>
  }

  return (
    <div className="products-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
    </div>
  )
}
