import { useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PlaceCard from '../../components/places/PlaceCard'
import { EmptyState, ErrorState, Loading } from '../../components/places/Status'
import { useAsync } from '../../hooks/useAsync'
import { getPlaces } from '../../services/placesService'
import { typeIcons } from '../places/placesData'
import { usePlacesText } from '../places/placesText'

export default function HomePage() {
  const t = usePlacesText()
  const navigate = useNavigate()
  const load = useCallback(() => getPlaces({ sort: 'rating' }), [])
  const { data: places, error, reload } = useAsync(load)
  const categories = [...new Map((places ?? []).filter((place) => place.type)
    .map((place) => [place.type, t.types[place.type] ?? place.typeName])).entries()]

  function search(event) {
    event.preventDefault()
    const q = String(new FormData(event.currentTarget).get('q') ?? '').trim()
    navigate(q ? `/places?q=${encodeURIComponent(q)}` : '/places')
  }

  return (
    <>
      <section className="pl-hero">
        <div className="wrap pl-hero-inner">
          <h1>{t.home.title}</h1>
          <p>{t.home.lead}</p>
          <form className="pl-hero-search" role="search" onSubmit={search}>
            <label className="pl-search-field">
              <span className="pl-search-icon" aria-hidden="true" />
              <input name="q" type="search" dir="auto" placeholder={t.home.search} aria-label={t.home.search} />
            </label>
            <button type="submit">{t.home.go}</button>
          </form>
        </div>
      </section>

      <div className="wrap pl-page">
        {categories.length > 0 && <section className="pl-home-block" aria-labelledby="pl-home-types">
          <h2 id="pl-home-types">{t.home.types}</h2>
          <div className="pl-type-grid">
            {categories.map(([type, label]) => (
              <Link key={type} to={`/places?type=${type}`} className="pl-type-tile">
                <span aria-hidden="true">{typeIcons[type]}</span>
                {label}
              </Link>
            ))}
          </div>
        </section>}

        <section className="pl-home-block" aria-labelledby="pl-home-top">
          <div className="pl-block-head">
            <h2 id="pl-home-top">{t.home.top}</h2>
            <Link to="/places">{t.home.all}</Link>
          </div>
          {error ? (
            <ErrorState onRetry={reload} />
          ) : !places ? (
            <Loading />
          ) : !places.length ? (
            <EmptyState>{t.explore.empty}</EmptyState>
          ) : (
            <div className="pl-grid">
              {places.slice(0, 3).map((place) => <PlaceCard key={place.id} place={place} />)}
            </div>
          )}
        </section>

        <section className="pl-home-block" aria-labelledby="pl-home-sections">
          <h2 id="pl-home-sections">{t.home.sections}</h2>
          <div className="pl-section-grid">
            {t.home.links.map((item) => (
              <Link key={item.to} to={item.to} className="pl-section-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
