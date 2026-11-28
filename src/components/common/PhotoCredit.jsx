export default function PhotoCredit({ photo, children }) {
  if (!photo) return children
  const credit = [photo.author, photo.license].filter(Boolean).join(' · ')

  return (
    <a className="catalog-photo-link" href={photo.source} title={credit} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
