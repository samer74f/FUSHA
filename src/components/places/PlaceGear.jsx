import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useAsync } from '../../hooks/useAsync'
import { usePlacesText } from '../../pages/places/placesText'
import { getProductContent } from '../../pages/store/productContent'
import { getProductsByIds } from '../../pages/store/storeService'

export default function PlaceGear({ recommendations }) {
  const t = usePlacesText()
  const load = useCallback(async () => {
    const { data, error } = await getProductsByIds(recommendations.map((item) => item.productId))
    if (error) throw error
    return data ?? []
  }, [recommendations])
  const { data: products, loading, error, reload } = useAsync(load)
  const price = new Intl.NumberFormat(t.locale, { style: 'currency', currency: 'ILS' })

  return (
    <section className="pl-gear" aria-labelledby="pl-gear-title">
      <div className="pl-block-head">
        <h2 id="pl-gear-title">{t.details.gear}</h2>
        <Link to="/equipment#guide">{t.details.equipmentGuide}</Link>
      </div>
      {loading && <p className="pl-muted" role="status">{t.details.gearLoading}</p>}
      {error && (
        <div className="pl-gear-error" role="status">
          <p>{t.details.gearError}</p>
          <button type="button" onClick={reload}>{t.status.retry}</button>
        </div>
      )}
      <ul className="pl-gear-grid">
        {recommendations.map((item) => {
          const product = products?.find((entry) => entry.id === item.productId)
          const name = product ? getProductContent(product, t.language).name : item.name[t.language]

          return (
            <li className="pl-gear-card" key={item.productId}>
              {product?.image_url && <img src={product.image_url} alt="" loading="lazy" />}
              <div className="pl-gear-body">
                <h3 dir="auto">{name}</h3>
                <p className="pl-muted">{item.reason[t.language]}</p>
                {product ? (
                  <div className="pl-gear-actions">
                    <strong>{price.format(product.price)}</strong>
                    {product.stock <= 0 && <span className="pl-muted">{t.details.outOfStock}</span>}
                    <Link to={`/store/${product.id}`} className="pl-link-btn">{t.details.viewInStore}</Link>
                  </div>
                ) : !loading && !error && (
                  <p className="pl-muted">{t.details.gearUnavailable}</p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
