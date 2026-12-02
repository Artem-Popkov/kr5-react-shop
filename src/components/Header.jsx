import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import AppBar from '@mui/material/AppBar'
import Badge from '@mui/material/Badge'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import { useColorScheme } from '@mui/material/styles'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' },
]

export default function Header({ addedCount }) {
  const { mode, systemMode, setMode } = useColorScheme()
  const isDark = (mode === 'system' ? systemMode : mode) === 'dark'
  const themeLabel = isDark ? 'Включить светлую тему' : 'Включить тёмную тему'

  return (
    <AppBar component="header" position="static" color="transparent" elevation={0} className="site-header">
      <Toolbar disableGutters className="shell site-header__inner">
        <Link className="brand" to="/">
          <img src={`${import.meta.env.BASE_URL}images/mark.svg`} width="40" height="48" alt="" />
          <span>Пора за ёлкой<small>Искусственные ёлки</small></span>
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          {navLinks.map(({ to, label, end }) => (
            <Button component={NavLink} to={to} end={end} key={to} color="inherit">{label}</Button>
          ))}
          <Button
            component={NavLink}
            to="/cart"
            color="inherit"
            startIcon={<Badge badgeContent={addedCount} showZero color="primary" max={99}>
              <ShoppingBagOutlinedIcon fontSize="small" />
            </Badge>}
            aria-label={`Корзина, добавлено товаров: ${addedCount}`}
            sx={{ gap: .5 }}
          >
            Корзина
          </Button>
        </nav>
        <IconButton
          className="theme-toggle"
          color="inherit"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={() => setMode(isDark ? 'light' : 'dark')}
          sx={{ width: 44, height: 44, border: '1px solid', borderColor: 'divider' }}
        >
          {isDark ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}
