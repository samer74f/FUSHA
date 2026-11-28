import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import CompareButton from '../../components/places/CompareButton'
import Gallery from '../../components/places/Gallery'
import MapView from '../../components/places/MapView'
import PlaceGear from '../../components/places/PlaceGear'
import PlaceReviews from '../../components/places/PlaceReviews'
import StarRating from '../../components/places/StarRating'
import { ErrorState, Loading } from '../../components/places/Status'
import { useAsync } from '../../hooks/useAsync'
import { getPlace } from '../../services/placesService'
import { getLocalizedPlaceContent, getPlaceFacts } from './placesData'
import { getPlaceActivities, getPlacePlan } from './placePlans'
import { usePlacesText } from './placesText'

export default function PlaceDetailsPage() {
  const t = usePlacesText()
  const { id } = useParams()
  const load = useCallback(() => getPlace(id), [id])
  const { data: place, error, reload } = useAsync(load)

  if (error) {
    return (
      <div className="wrap pl-page">
        {error.message === 'not-found' ? <ErrorState message={t.details.notFound} /> : <ErrorState onRetry={reload} />}
        <p className="pl-center"><Link to="/places" className="pl-link-btn">{t.details.back}</Link></p>
      </div>
    )
  }
  // Keep showing the page while it reloads (e.g. after a new review); show spinner only for a new place.
  if (!place || (place.id !== id.toLowerCase() && place.slug !== id)) return <div className="wrap pl-page"><Loading /></div>
  const category = t.types[place.type] ?? place.typeName
  const { name, region, description } = getLocalizedPlaceContent(place, t.language)
  const { country, difficulty } = getPlaceFacts(place, t.language)
  const hasLocation = Number.isFinite(place.lat) && Number.isFinite(place.lng)
  const plan = getPlacePlan(place.slug)
  const activities = getPlaceActivities(plan, t.language)
  const admission = plan?.adultAdmission == null ? t.details.feeUnknown
    : new Intl.NumberFormat(t.locale, { style: 'currency', currency: 'ILS', maximumFractionDigits: 0 })
      .format(plan.adultAdmission)

  return (
    <div className="wrap pl-page">
      <Link to="/places" className="pl-back">{t.details.back}</Link>
      <header className="pl-details-head">
        <div className="pl-details-title">
          <p className="pl-chips">
            {category && <span className="pl-chip">{category}</span>}
            {region && <span className="pl-chip" dir="auto">{region}</span>}
          </p>
          <h1 dir="auto">{name}</h1>
          <StarRating value={place.rating} count={place.reviewCount} />
        </div>
        <CompareButton id={place.id} />
      </header>

      <Gallery key={place.id} pictures={place.pictures} name={name} />

      <div className="pl-details-grid">
        <section className="pl-panel">
          <h2>{t.details.about}</h2>
          <p dir="auto">{description}</p>
          <h3 id="pl-activities">{t.details.activities}</h3>
          {activities.length ? (
            <ul className="pl-activities" aria-labelledby="pl-activities">
              {activities.map((activity) => <li className="pl-chip" key={activity}>{activity}</li>)}
            </ul>
          ) : <p className="pl-muted">{t.details.activitiesUnknown}</p>}
        </section>
        <aside className="pl-panel">
          <h2>{t.details.info}</h2>
          <dl className="pl-info">
            {region && <div><dt>{t.details.city}</dt><dd dir="auto">{region}</dd></div>}
            {country && <div><dt>{t.details.country}</dt><dd dir="auto">{country}</dd></div>}
            {difficulty && <div><dt>{t.details.difficulty}</dt><dd dir="auto">{difficulty}</dd></div>}
            <div><dt>{t.details.fee}</dt><dd>{admission}</dd></div>
          </dl>
          {plan?.source && <a className="pl-source-link" href={plan.source} target="_blank" rel="noreferrer">{t.details.visitSource}</a>}
          {hasLocation && (
            <>
              <h3>{t.details.location}</h3>
              <MapView lat={place.lat} lng={place.lng} name={name} />
            </>
          )}
        </aside>
      </div>

      {plan?.gear?.length > 0 && <PlaceGear key={place.id} recommendations={plan.gear} />}
      <PlaceReviews key={place.id} placeId={place.id} onChange={reload} />
    </div>
  )
}
