import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../content/site'
import { area } from '../content/sites'
import Amenities from './sites/Amenities'
import SitePhoto from './sites/SitePhoto'
import Icon from './Icon'
import { useOpenOnScroll } from '../hooks/useOpenOnScroll'

// "Where you'll camp": one wide photo of the camping area with a card over
// its corner (price, summary and short good-to-know points), and a strip
// of smaller photos overlapping its bottom edge.
// Tapping a small photo shows it in the big frame.
const Sites = () => {
  const [cur, setCur] = useState(0)
  const stage = useOpenOnScroll<HTMLDivElement>()
  return (
    <section id="sites" className="section light sites-a3">
      <div className="container">
        <p className="about-eyebrow">The sites</p>
        <h2>Where you'll camp</h2>

        <div className="a3-stage" ref={stage}>
          <div className="a3-hero">
            <SitePhoto key={cur} src={area.photos[cur].src} srcSet={area.photos[cur].srcSet} sizes="(max-width: 700px) 100vw, 1140px" alt={`The camping area, photo ${cur + 1}`} temporary={area.temporaryPhotos} />
          </div>
          <div className="a3-card">
            <h3>{area.name}</h3>
            <p className="site-price"><strong>${site.pricePerSiteNight}</strong> per site, per night</p>
            <p className="site-details">{area.summary}</p>
            <ul className="card-facts" aria-label="Good to know">
              {area.facts.map((f) => <li key={f}><Icon name="tick" size={18} />{f}</li>)}
            </ul>
            <Link to="/book" className="hero-btn primary">Book your stay</Link>
          </div>
        </div>
        <div className="a3-strip">
          {area.photos.map((photo, i) => (
            <button
              key={photo.src}
              className={i === cur ? 'active' : ''}
              onClick={() => setCur(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === cur}
            >
              <SitePhoto src={photo.thumb} alt="" temporary={area.temporaryPhotos} />
            </button>
          ))}
        </div>

        <Amenities />
      </div>
    </section>
  )
}

export default Sites
