import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../../content/profile'
import { site } from '../../config/site'
import { useText } from '../../context/preferences'
import { link } from '../../hooks/navigation'
import { Picture, asset } from '../ui/Picture'
declare const __CV__: typeof site.cv
export function About() {
  const { show, t, locale } = useText()
  const cv = __CV__[locale]
  return (
    <div className="intro">
      <div className="copy">
        <div className="eyebrow" id="about-label">
          {t.about}
        </div>
        <h1>
          {site.name}
          <span>.</span>
        </h1>
        <p className="specialty">{show(profile.specialty)}</p>
        {profile.city && (
          <p className="place">
            <MapPin />
            {profile.city}
          </p>
        )}
        <p className="bio">{show(profile.bio)}</p>
        <div className="actions flex flex-wrap gap-3">
          {link('work') && (
            <a className="btn solid" href={link('work')}>
              {t.see}
              <ArrowDownRight />
            </a>
          )}
          {link('contact') && (
            <a className="btn" href={link('contact')}>
              <Mail />
              {t.contact}
            </a>
          )}
          {cv && (
            <a className="btn" href={asset(cv)} download>
              <Download />
              {t.cv}
            </a>
          )}
        </div>
      </div>
      <figure className="portrait">
        <Picture image={profile.portrait} position={profile.position} />
        <figcaption>
          <span>Fig. 01</span>
          <i />
          {site.demo ? t.demo : site.name}
        </figcaption>
      </figure>
    </div>
  )
}
