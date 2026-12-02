import { useLayoutEffect, useRef, useState } from 'react'
import AppBar from '@mui/material/AppBar'
import ButtonBase from '@mui/material/ButtonBase'
import { useColorScheme } from '@mui/material/styles'
import { Link, NavLink } from 'react-router-dom'
import { useShop } from '../hooks/shopContext.js'
import { asset } from '../utils/shop.js'
import ShopSearch from './ShopSearch.jsx'

export default function Header() {
  const { count } = useShop()
  const bar = useRef(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const { mode, systemMode, setMode } = useColorScheme()
  const dark = (mode === 'system' ? systemMode : mode) === 'dark'
  useLayoutEffect(() => {
    const header = bar.current
    const updateHeight = () => document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`)
    const observer = new ResizeObserver(updateHeight)
    updateHeight()
    observer.observe(header)
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <AppBar ref={bar} position="static" color="transparent" elevation={0} className="site-header" sx={{ zIndex: 50, color: 'var(--ink)' }}>
        <div className="shell site-header__inner">
          <Link className="brand" to="/">
            <img src={asset('images/mark.svg')} width="32" height="40" alt="" />
            <span>Пора за ёлкой<small>ИСКУССТВЕННЫЕ ЁЛКИ</small></span>
          </Link>
          <nav className="site-nav" aria-label="Основная навигация">
            <NavLink to="/catalog">Каталог</NavLink><NavLink to="/guide">Как выбрать</NavLink>
            <NavLink to="/delivery">Доставка</NavLink><NavLink to="/contacts">Контакты</NavLink>
          </nav>
          <div className="store-tools">
            <ButtonBase disableRipple className="search-open" type="button" aria-label="Поиск по магазину" aria-haspopup="dialog" onClick={() => setSearchOpen(true)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>
            </ButtonBase>
            <Link className="saved-link" to="/favorites" aria-label="Избранное" title="Избранное">♡</Link>
            <Link className="bag-open" to="/cart">Корзина <span>{count}</span></Link>
            <Link to="/account">Кабинет</Link>
            <ButtonBase disableRipple id="theme-switch" type="button" aria-label={dark ? 'Светлая тема' : 'Тёмная тема'} title="Сменить тему" onClick={() => setMode(dark ? 'light' : 'dark')}>
              {dark ? '☀' : '☾'}
            </ButtonBase>
          </div>
        </div>
      </AppBar>
      {searchOpen && <ShopSearch close={() => setSearchOpen(false)} />}
    </>
  )
}
