import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, id, title }) {
  return (
    <section className="products-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {products.length > 0 ? (
        <div className="products-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : <p>Товары не найдены.</p>}
    </section>
  )
}
