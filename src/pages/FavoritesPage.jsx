import { Link } from 'react-router-dom'
import FavoritesList from '../components/FavoritesList.jsx'

export default function FavoritesPage() {
  return <section className="shell section purchase-page"><Link className="text-link" to="/catalog">К каталогу</Link><h1>Избранное</h1><FavoritesList /></section>
}
