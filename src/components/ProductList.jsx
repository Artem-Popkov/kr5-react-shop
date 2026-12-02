import Alert from '@mui/material/Alert'
import ProductCard from './ProductCard.jsx'

export default function ProductList({ products }) {
  if (products.length === 0) {
    return <Alert className="products-empty" severity="info" role="status">Подходящей модели нет. Попробуйте другое название или тип хвои.</Alert>
  }

  return (
    <div className="products-grid">
      {products.map((product, index) => <ProductCard key={product.id} product={product} animationIndex={index} featured={product.id === 'slim'} />)}
    </div>
  )
}
