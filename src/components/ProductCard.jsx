import { useEffect, useRef, useState } from 'react'
import Card from '@mui/material/Card'
import { Link } from 'react-router-dom'
import { categoryLabels } from '../data/categories.js'
import { useShop } from '../hooks/shopContext.js'
import { formatProductPrice, getProductPrice } from '../utils/productUtils.js'
import { asset, availableVariants, productUrl } from '../utils/shop.js'
import FavoriteToggle from './FavoriteToggle.jsx'
import GiftBadge from './GiftBadge.jsx'
import QuantityStepper from './QuantityStepper.jsx'

export default function ProductCard({ product, tag, animationIndex, featured = false }) {
  const [qty, setQty] = useState(1)
  const [shown, setShown] = useState(false)
  const card = useRef(null)
  const { addProduct } = useShop()
  const tree = product.category === 'trees'
  const variants = availableVariants(product)
  const price = formatProductPrice(getProductPrice(product))
  const to = productUrl(product)
  const animated = animationIndex !== undefined && typeof IntersectionObserver !== 'undefined'
  useEffect(() => {
    if (!animated) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShown(true)
      observer.disconnect()
    }, { threshold: .25, rootMargin: '0px 0px -64px 0px' })
    observer.observe(card.current)
    return () => observer.disconnect()
  }, [animated])

  return (
    <Card ref={card} component="article" id={featured ? product.id : undefined} className={`product-card${animated ? ' scroll-frame' : ''}${shown ? ' in-frame' : ''}`}
      style={animated ? { '--card-delay': `${animationIndex % 3 * 90}ms` } : undefined}
      elevation={0} square sx={{ bgcolor: 'transparent', color: 'inherit', overflow: 'visible' }}>
      <Link className="product-card__photo" to={to}>
        <img src={asset(product.image)} srcSet={product.smallImage ? `${asset(product.smallImage)} 240w, ${asset(product.image)} 480w` : undefined}
          sizes="(min-width: 1100px) 24vw, (min-width: 640px) 45vw, 90vw" alt={product.imageAlt || product.title} width="480" height="640" loading="lazy" />
        {(tag || tree) && <span className="tag">{tag || product.material}</span>}
      </Link>
      <div className="product-card__body">
        {!featured && <p className="eyebrow">{tree ? `${product.material} хвоя` : categoryLabels[product.category]}</p>}
        <h3><Link to={to}>{product.title}</Link></h3>
        {featured && <><p className="slim-feature">Узкая крона для небольших комнат</p><strong className="slim-price">от {price}</strong></>}
        <p className="product-card__sizes">{tree ? variants.map(({ height }) => `${height} см`).join(' · ') : product.description}</p>
        <div className="bag-controls">
          {!tree && <strong>{price}</strong>}
          <QuantityStepper value={qty} onChange={setQty} label={product.title} />
          {tree ? <>{!featured && <span>от {price} за штуку</span>}<Link className="button" to={`${to}?qty=${qty}#choose-height`}>Выбрать размер</Link></>
            : <button type="button" onClick={() => addProduct(product, null, qty)}>В корзину</button>}
        </div>
      </div>
      {tree && <GiftBadge product={product} />}
      <FavoriteToggle product={product} />
    </Card>
  )
}
