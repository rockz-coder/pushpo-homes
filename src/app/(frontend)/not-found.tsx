import Link from 'next/link'
import React from 'react'

import { SkyTop } from '@/components/skyline/SkyTop'

/** Pushpo: "page not found", at night. */
export default function NotFound() {
  return (
    <main className="sk-404">
      <SkyTop sky="night" street="all">
        <h1>
          Nobody lives
          <br />
          <em className="sk-em">at this address.</em>
        </h1>
        <p>The page may have moved when the website was renewed.</p>
        <div className="sk-row">
          <Link className="sk-btn lime" href="/">
            Go to the home page
          </Link>
          <Link className="sk-link" href="/projects">
            See the projects
          </Link>
        </div>
      </SkyTop>
    </main>
  )
}
