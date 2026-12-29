'use client'

import React, { useState } from 'react'

import { LeadForm, type LeadFormProps } from '../pageBlocks/LeadForm'

type Office = { name: string; address: string; hours: string; phone: string; tel: string }

/** The message form next to the offices. The map is loaded only when the visitor asks for it. */
export const Contact: React.FC<LeadFormProps & { offices: Office[] }> = ({ offices, ...form }) => {
  const [map, setMap] = useState(false)
  const head = offices.find((o) => o.address)
  const place = head ? encodeURIComponent(head.address.replace(/\s*\n\s*/g, ', ')) : ''
  return (
    <div className="sk-contact-in">
      <div className="sk-form">
        <LeadForm {...form} />
      </div>
      <div className="sk-offices">
        {offices.map((o) => (
          <div className={o.address ? 'main' : ''} key={o.name}>
            <h2>{o.name}</h2>
            {o.address && <address>{o.address}</address>}
            {o.hours && <p>{o.hours}</p>}
            {o.phone && <a href={o.tel}>{o.phone}</a>}
          </div>
        ))}
        {head && (
          <>
            <div className="sk-row">
              <button className="sk-btn" onClick={() => setMap(!map)} type="button">
                {map ? 'Close the map' : 'Show the map'}
              </button>
              <a
                className="sk-link"
                href={`https://www.google.com/maps/search/?api=1&query=${place}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                Open in Google Maps
              </a>
            </div>
            {map && (
              <iframe
                allowFullScreen
                loading="lazy"
                src={`https://www.google.com/maps?q=${place}&output=embed`}
                title="Map of the office"
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
