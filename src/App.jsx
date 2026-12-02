import './App.css'
import Header from './components/Header.jsx'
import ProductList from './components/ProductList.jsx'
import { products } from './data/products.js'

const trees = products.filter((product) => product.category === 'trees')
const decorations = products.filter((product) => product.category !== 'trees')

export default function App() {
  return (
    <>
      <a className="skip-link" href="#catalog">К каталогу</a>
      <Header />
      <main className="shell catalog" id="catalog" tabIndex={-1}>
        <div className="page-heading">
          <h1>Ёлки и декор</h1>
          <p>Искусственные ёлки, гирлянды и украшения для дома.</p>
        </div>
        <ProductList id="trees" title="Искусственные ёлки" products={trees} />
        <ProductList id="decor" title="Гирлянды и декор" products={decorations} />
      </main>
    </>
  )
}
