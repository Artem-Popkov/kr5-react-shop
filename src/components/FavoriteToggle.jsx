import { useShop } from '../hooks/shopContext.js'

export default function FavoriteToggle({ product }) {
  const { favorites, toggleFavorite } = useShop()
  const active = favorites.includes(product.id)
  return (
    <button className="favorite-toggle" type="button" aria-pressed={active} aria-label={`Избранное: ${product.title}`} title={active ? 'Убрать из избранного' : 'В избранное'} onClick={() => toggleFavorite(product.id)}>{active ? '♥' : '♡'}</button>
  )
}
