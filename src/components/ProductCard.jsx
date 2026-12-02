import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router-dom'
import { categoryLabels } from '../data/categories.js'
import { formatProductPrice, getProductPrice } from '../utils/productUtils.js'

export default function ProductCard({ product, onAdd }) {
  const { id, title, description, category, material, image, smallImage, variants, isAvailable } = product
  const availableHeights = variants?.filter((variant) => variant.available).map((variant) => variant.height) ?? []
  const categoryLabel = material ? `${material} хвоя` : categoryLabels[category]
  const base = import.meta.env.BASE_URL
  const productPath = `/catalog/${id}`

  return (
    <Card component="article" className="product-card" variant="outlined" sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      {image && (
        <Link className="product-card__photo" to={productPath} tabIndex={-1} aria-hidden="true">
          <img
            src={`${base}${image}`}
            srcSet={smallImage ? `${base}${smallImage} 240w, ${base}${image} 480w` : undefined}
            sizes={smallImage ? '(min-width: 1360px) 311px, (min-width: 1040px) 25vw, (min-width: 820px) 33vw, (min-width: 540px) 50vw, 100vw' : undefined}
            alt={title}
            loading="lazy"
            decoding="async"
          />
        </Link>
      )}
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flex: 1, gap: .65 }}>
        <Typography variant="overline" color="text.secondary" sx={{ lineHeight: 1.4 }}>{categoryLabel}</Typography>
        <Typography component="h3" variant="h5"><Link to={productPath}>{title}</Link></Typography>
        {availableHeights.length > 0 && (
          <Typography variant="body2" color="text.secondary">{availableHeights.join(' / ')} см</Typography>
        )}
        <Typography variant="body2" color="text.secondary">{description}</Typography>
      </CardContent>
      <CardActions disableSpacing sx={{ px: 2, pb: 2, pt: 0, display: 'grid', gap: 1.25, justifyItems: 'start' }}>
        <Stack className="product-card__bottom" direction="row" sx={{ width: '100%', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: .75 }}>
          <strong>{availableHeights.length > 1 ? 'от ' : ''}{formatProductPrice(getProductPrice(product))}</strong>
          <Chip label={isAvailable ? 'В наличии' : 'Нет в наличии'} size="small" variant="outlined" color={isAvailable ? 'success' : 'default'} />
        </Stack>
        <Button className="product-card__add" variant="contained" size="small" disabled={!isAvailable} aria-label={`Добавить «${title}»`} onClick={onAdd}>
          Добавить
        </Button>
      </CardActions>
    </Card>
  )
}
