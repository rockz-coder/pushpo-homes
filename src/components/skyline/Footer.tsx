import Link from 'next/link'
import React from 'react'

import type { Footer as FooterData } from '@/payload-types'
import { linkHref, telHref } from '@/utilities/linkHref'

import { PushpoLogo } from '../PushpoLogo'
import type { Stop } from './types'

const NAMES = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
}

/** Pushpo: the footer, the street at night. Texts: Admin → Footer. The buildings: Admin → Projects. */
export const SiteFooter: React.FC<{ data: FooterData; stops: Stop[] }> = ({ data, stops }) => {
  const { headOffice: o } = data
  return (
    <footer className="sk-foot">
      <div className="sk-wrap sk-foot-in">
        <div>
          <Link aria-label="Pushpo Homes, home page" href="/">
            <PushpoLogo height={58} variant="light" />
          </Link>
          {data.about && <p className="sk-foot-a">{data.about}</p>}
          <address>
            {o?.address?.replace(/\s*\n\s*/g, ', ')}
            {o?.phone && <a href={telHref(o.phone)}>{o.phone}</a>}
            {o?.email && <a href={`mailto:${o.email}`}>{o.email}</a>}
          </address>
        </div>
        <nav aria-label="Projects">
          <h2>Projects</h2>
          {stops.map((b) => (
            <Link href={b.url} key={b.slug}>
              {b.name}
              <span>
                {b.area}, {b.sizes} sft
              </span>
            </Link>
          ))}
        </nav>
        {(data.columns || []).map((c) => (
          <nav aria-label={c.title} key={c.id || c.title}>
            <h2>{c.title}</h2>
            {(c.links || []).map((l) => (
              <Link href={linkHref(l.link)} key={l.id || l.link.label}>
                {l.link.label}
              </Link>
            ))}
          </nav>
        ))}
        {data.social && data.social.length > 0 && (
          <nav aria-label="Social media">
            <h2>Follow us</h2>
            {data.social.map((s) => (
              <a href={s.url} key={s.url} rel="noopener noreferrer" target="_blank">
                {NAMES[s.platform]}
              </a>
            ))}
          </nav>
        )}
      </div>
      <div aria-hidden="true" className="sk-foot-street">
        {['psc', 'esk', 'cgp', 'dgc'].map((c) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className={c} key={c} loading="lazy" src={`/homes/${c}-night.webp`} />
        ))}
        <span />
      </div>
      <div className="sk-foot-end">
        <div className="sk-wrap">
          <p>{data.copyright}</p>
          {data.wordmark && <p>{data.wordmark}</p>}
          <nav aria-label="Legal">
            {(data.navItems || []).map(({ link, id }) => (
              <Link href={linkHref(link)} key={id || link.label}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
