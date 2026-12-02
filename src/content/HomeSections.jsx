import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'

function HomeCard({ products, id, tag, animationIndex }) {
  const product = products.find((entry) => entry.id === id)
  return product ? <ProductCard product={product} tag={tag} animationIndex={animationIndex} /> : null
}

export default function HomeSections({ products }) {
  const base = import.meta.env.BASE_URL
  return (
    <>
      
      <section className="shell section">
        <div className="section-heading">
          <div>
            <div className="forest-stats"><span><b data-count="models">12</b> моделей</span><span>от <b data-count="min">120</b> до <b data-count="height">270</b> см</span></div>
            <h2>У каждого дома —<br />своя ёлка.</h2>
          </div>
          <Link className="text-link" to="/catalog">Все модели <span className="sprig-icon" aria-hidden="true" /></Link>
        </div>
        <div className="products-grid">
          <HomeCard products={products} id="elegant" tag="Литая + ПВХ" animationIndex={0} />
          <HomeCard products={products} id="glow" tag="С тёплыми огнями" animationIndex={1} />
          <HomeCard products={products} id="snow" tag="Снежная коллекция" animationIndex={2} />
          <HomeCard products={products} id="slim" tag="Литая + ПВХ" animationIndex={3} />
        </div>
      </section>
      <section className="shell story section">
        <div className="story__visual">
          <img src={`${base}images/trees/vanessa-480.webp`} srcSet={`${base}images/trees/vanessa-240.webp 240w,
              ${base}images/trees/vanessa-480.webp 480w`} sizes="(min-width: 1100px) 40vw, (min-width: 640px) 45vw, 90vw" alt="Искусственная ёлка «Ванесса голубая», голубоватая хвоя, вид целиком" width="480" height="640" fetchPriority="high" /><span className="story__stamp">Создаём<br />маленькие<br />традиции</span>
        </div>
        <div className="story__copy">
          <p className="eyebrow">ВЫБРАТЬ ПРОЩЕ, ЧЕМ КАЖЕТСЯ</p>
          <h2>Красиво.<br />И подходит<br /><em>именно вам.</em></h2>
          <p className="lead">
            Начните с места, где будет стоять ёлка. А мы поможем разобраться с
            остальным.
          </p>
          <ol className="steps">
            <li>
              <strong>Измерьте пространство</strong><span>Высота потолка и свободная ширина важнее красивой
                фотографии.</span>
            </li>
            <li>
              <strong>Выберите характер хвои</strong><span>Литая или комбинированная, зелёная или заснеженная.</span>
            </li>
            <li>
              <strong>Добавьте своё настроение</strong><span>Тёплые огни, семейные игрушки и одна новая традиция.</span>
            </li>
          </ol>
          <Link className="text-link" to="/guide">Небольшой гид по выбору
            <span className="sprig-icon" aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="quiet-banner">
        <div className="shell">
          <p className="eyebrow">ВЕЩИ, КОТОРЫЕ ОБЪЕДИНЯЮТ</p>
          <h2>Не просто ёлка.<br />Место, где собираются <em>все.</em></h2>
          <Link className="button button--light" to="/catalog">Выбрать для своего дома
            <span className="sprig-icon" aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="shell section faq-layout">
        <div>
          <p className="eyebrow">ПЕРЕД ПОКУПКОЙ</p>
          <h2>Ответы без<br />лишней суеты.</h2>
          <p>Размеры, материалы и забота о ёлке.</p>
        </div>
        <div className="faq">
          <details>
            <summary>Как выбрать высоту?</summary>
            <p>
              Измерьте потолок и оставьте место для подставки и верхушки. Для
              первого сравнения ориентируйтесь на запас 20–30 см; точный выбор
              зависит от украшения и размеров выбранной модели.
            </p>
          </details>
          <details>
            <summary>Чем отличаются литая хвоя и ПВХ?</summary>
            <p>Литые иголки объёмные, у плёночной ПВХ-хвои иголки плоские и мягкие. Маркировка «Литая + ПВХ» означает, что в кроне есть оба вида веток. <Link to="/guide#tree-types">Сравнить типы хвои</Link>.</p>
          </details>
          <details>
            <summary>Чем силуэт ели отличается от сосны?</summary>
            <p>У искусственной ели обычно короткие иголки и заметные ярусы. Сосновый силуэт чаще узнают по длинным иголкам в пучках. И ель, и сосна могут быть сделаны из разных материалов.</p>
          </details>
          <details>
            <summary>Что входит в комплект?</summary>
            <p>
              В комплект входят секции ёлки, подставка и
              инструкция. Подсветка предусмотрена только у моделей LED. Игрушки
              на интерьерных фотографиях не входят в комплект.
            </p>
          </details>
          <details>
            <summary>Как хранить ёлку после праздников?</summary>
            <p>
              Снимите украшения, отключите подсветку, аккуратно сложите ветви и
              уберите секции в сухое место. Порядок разборки сверяйте с
              инструкцией конкретной модели.
            </p>
          </details>
        </div>
      </section>
    </>
  )
}
