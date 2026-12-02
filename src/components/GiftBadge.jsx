export default function GiftBadge({ product }) {
  if (!['slim', 'elegant'].includes(product.id)) return null
  return (
    <details className="gift-badge">
      <summary>Подарок</summary>
      <p>Гирлянда «Роса», 5 м в подарок к каждой ёлке «{product.title}» любой высоты.</p>
    </details>
  )
}
