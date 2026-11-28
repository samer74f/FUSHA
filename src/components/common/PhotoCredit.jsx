export default function PhotoCredit({ photo, label }) {
  return (
    <small className="catalog-photo-credit">
      {label}{' '}
      <a href={photo.source} target="_blank" rel="noreferrer" dir="auto">{photo.author}</a>
      {photo.license && (
        <>{' · '}<a href={photo.licenseUrl} target="_blank" rel="noreferrer" dir="ltr">{photo.license}</a></>
      )}
    </small>
  )
}
