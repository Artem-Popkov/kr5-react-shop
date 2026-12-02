import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { bulbs, wire } from '../data/garland.js'
import { asset } from '../utils/shop.js'

const days = new Intl.NumberFormat('ru', { style: 'unit', unit: 'day', unitDisplay: 'long' })
const hours = new Intl.NumberFormat('ru', { style: 'unit', unit: 'hour', unitDisplay: 'long' })

function timeToNewYear() {
  const now = Date.now()
  const year = new Date(now + 3 * 3600000).getUTCFullYear()
  const remaining = Math.floor((Date.UTC(year, 11, 31, 21) - now) / 3600000)
  return remaining ? `${days.format(Math.floor(remaining / 24))} ${hours.format(remaining % 24)}` : 'Меньше часа'
}

export default function Hero() {
  const [countdown, setCountdown] = useState(timeToNewYear)
  const hero = useRef(null)
  const picture = useRef(null)
  const star = useRef(null)
  const lights = useRef(null)
  const animation = useRef(0)

  function replay() {
    hero.current?.classList.remove('is-lights-ready')
    star.current?.classList.remove('is-lights-ready')
    cancelAnimationFrame(animation.current)
    animation.current = requestAnimationFrame(() => {
      animation.current = requestAnimationFrame(() => {
        hero.current?.classList.add('is-lights-ready')
        star.current?.classList.add('is-lights-ready')
      })
    })
  }

  useEffect(() => {
    const updateTime = () => setCountdown(timeToNewYear())
    const timer = setInterval(updateTime, 30000)
    document.addEventListener('visibilitychange', updateTime)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', updateTime)
    }
  }, [])

  useEffect(() => {
    const image = picture.current.querySelector('img')
    const heroElement = hero.current
    const pictureElement = picture.current
    const starElement = star.current
    const lightsElement = lights.current
    function align() {
      const frame = pictureElement.getBoundingClientRect()
      const outer = heroElement.getBoundingClientRect()
      const scale = Math.max(frame.width / 1536, frame.height / 1024)
      const [x, y] = getComputedStyle(image).objectPosition.split(' ')
      const percent = (value) => value?.endsWith('%') ? Number.parseFloat(value) / 100 : .5
      const width = 1536 * scale
      const height = 1024 * scale
      const left = frame.left + (frame.width - width) * percent(x)
      const top = frame.top + (frame.height - height) * percent(y)
      Object.assign(starElement.style, { width: `${120 * scale}px`, left: `${left + window.scrollX + 1063 * scale}px`, top: `${top + window.scrollY + 62 * scale}px` })
      Object.assign(lightsElement.style, { width: `${width}px`, height: `${height}px`, left: `${left - outer.left}px`, top: `${top - outer.top}px` })
    }
    function onLoad() {
      align()
      replay()
    }
    const observer = new ResizeObserver(align)
    observer.observe(pictureElement)
    observer.observe(heroElement)
    image.addEventListener('load', onLoad)
    if (image.complete && image.naturalWidth) onLoad()
    return () => {
      observer.disconnect()
      image.removeEventListener('load', onLoad)
      cancelAnimationFrame(animation.current)
    }
  }, [])

  return (
    <>
      <svg ref={star} className="tree-topper" viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
        <defs><radialGradient id="tree-star-glow"><stop stopColor="#ffe299" stopOpacity=".8" /><stop offset="1" stopColor="#ffd36e" stopOpacity="0" /></radialGradient></defs>
        <g className="hero-star"><circle r="60" fill="url(#tree-star-glow)" />
          <polygon className="star-body" points="0,-25 6.17,-8.49 23.78,-7.73 9.99,3.24 14.69,20.23 0,10.5 -14.69,20.23 -9.99,3.24 -23.78,-7.73 -6.17,-8.49" />
          <path d="M0-20 0 0 19-6M0 0 12 16M0 0-12 16M0 0-19-6" fill="none" stroke="#fff3cc" strokeWidth=".8" opacity=".9" />
        </g>
      </svg>
      <section ref={hero} className="hero">
        <picture className="hero__picture" ref={picture}>
          <source media="(min-width: 768px)" srcSet={asset('images/hero-unlit-1600.webp')} />
          <img src={asset('images/hero-unlit-800.webp')} width="1600" height="1067" alt="Зелёная ёлка в светлой гостиной, украшенная шарами цвета шампанского" fetchPriority="high" />
        </picture>
        <svg ref={lights} className="hero-lights" viewBox="0 0 1536 1024" aria-hidden="true" focusable="false">
          <defs><radialGradient id="tree-bulb-glow"><stop offset="0" stopColor="#fff4c4" stopOpacity=".95" /><stop offset=".25" stopColor="#ffd071" stopOpacity=".65" /><stop offset="1" stopColor="#ffc459" stopOpacity="0" /></radialGradient></defs>
          <path className="spiral-wire" pathLength="1" d={wire} />
          {bulbs.map(([front, delay, x, y, glowRadius, radius]) => (
            <g key={delay} className={`garland-bulb ${front ? 'bulb-front' : 'bulb-back'}`} style={{ '--light-delay': delay }}>
              <circle className="bulb-glow" cx={x} cy={y} r={glowRadius} /><circle className="bulb-core" cx={x} cy={y} r={radius} />
            </g>
          ))}
        </svg>
        <div className="shell hero__inner"><div className="hero__copy">
          <div className="new-year">До Нового года <span id="new-year-time">{countdown}</span></div>
          <h1>Найдём ёлку<br /><em>для твоего дома</em></h1>
          <div className="hero-actions">
            <Link className="hero-action" to="/catalog">Выбрать ёлку <span className="sprig-icon" aria-hidden="true" /></Link>
            <Link className="hero-action hero-action--glass" to="/guide#room">Подобрать по комнате</Link>
          </div>
        </div></div>
        <button className="hero-replay" type="button" onClick={replay}>Добавить немного волшебства <span className="sprig-icon" aria-hidden="true" /></button>
      </section>
    </>
  )
}
