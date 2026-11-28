import { Link, useLocation } from 'react-router-dom'
import { getProductContent } from '../../pages/store/productContent.js'
import { useStoreLocale } from '../../pages/store/storeLocale.js'
import { getCatalogPhoto } from '../../services/catalogPhotos.js'

export default function ProductCard({ product, onAdd, canAdd }) {
  const { language, t } = useStoreLocale()
  const { name, description, category } = getProductContent(product, language)
  const location = useLocation()
  const inStock = Number(product.stock) > 0
  const photoClass = getCatalogPhoto(product.image_url) ? 'store-product-image store-catalog-photo' : 'store-product-image'
  return (
    <article className="store-product-card">
      <Link className="store-product-image-link" to={`/store/${product.id}`} tabIndex={-1} aria-hidden="true">
        {product.image_url ? (
          <img className={photoClass} src={product.image_url} alt="" loading="lazy" />
        ) : (
          <div className="store-product-image store-product-image-placeholder" aria-label={t('No image available')}>
            FUSHA
          </div>
        )}
      </Link>
      <div className="store-product-info">
        <span className="store-category">{category || t('Trip gear')}</span>
        <h2><Link to={`/store/${product.id}`} dir="auto">{name}</Link></h2>
        <p className="store-product-description" dir="auto">{description || t('Practical gear for your next adventure.')}</p>
        <div className="store-product-footer">
          <strong>{Number(product.price).toFixed(2)} ₪</strong>
          {canAdd || !inStock ? (
            <button type="button" onClick={() => onAdd(product)} disabled={!inStock}>
              {inStock ? t('Add to cart') : t('Out of stock')}
            </button>
          ) : (
            <Link className="store-primary-button" to="/login" state={{ from: location }}>{t('Sign in to add to cart')}</Link>
          )}
        </div>
      </div>
    </article>
  )
}
