import { getProducts } from '../api/productsApi.js'
import Hero from '../components/Hero.jsx'
import HomeSections from '../content/HomeSections.jsx'
import { useProductRequest } from '../hooks/useProductRequest.js'

export default function HomePage() {
  const { data } = useProductRequest(getProducts)
  return <><Hero /><HomeSections products={data ?? []} /></>
}
