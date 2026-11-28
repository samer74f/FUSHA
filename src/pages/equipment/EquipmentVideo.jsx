import { useState } from 'react'

export default function EquipmentVideo({ video, language, text }) {
  const [open, setOpen] = useState(false)
  const title = video.title[language]
  const videoId = `equipment-video-${video.id}`

  return (
    <div className="equipment-video">
      <button type="button" className="secondary" aria-expanded={open} aria-controls={videoId}
        onClick={() => setOpen((visible) => !visible)}>
        {open ? text.hideVideo : text.watchVideo}
      </button>
      <div id={videoId} hidden={!open}>
        <h4>{title}</h4>
        <p>{video.summary[language]}</p>
        {open && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}`}
            title={title}
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
        <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">{text.watchOnYouTube}</a>
        <small>{video.source}</small>
      </div>
    </div>
  )
}
