import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, onAdd }) {
  if (products.length === 0) {
    return <p className="products-empty">Товары не найдены. Измените запрос или сбросьте фильтры.</p>
  }

  return (
    <div className="products-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
    </div>
  )
}
