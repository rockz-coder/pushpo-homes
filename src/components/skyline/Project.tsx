import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import type { GeVisitFormBlock } from '@/payload-types'

import { Paragraphs } from '../pageBlocks/text'
import { Brochure } from './Brochure'
import { Cut } from './Cut'
import { getForm } from './data'
import { Floors } from './Floors'
import { Gallery } from './Gallery'
import { Life } from './Life'
import { complex, crumbs, Faq, ForGoogle, formFields, questions, VisitSection } from './parts'
import { Places } from './Places'
import { Plans } from './Plans'
import { Rise } from './Rise'
import { Solo } from './Solo'
import { type Building, nf, sizeRange, STAGE } from './types'
import { Walk } from './Walk'

const NOTE =
  'Drawn from the plans in our brochure. Sizes are approximate and can change. Flats are sold without furniture.'

/** Pushpo: the page of one project, /projects/<slug>. Everything on it comes from Projects in the admin. */
export const ProjectPage = async ({
  b,
  next,
  visit,
}: {
  b: Building
  next?: Building
  visit?: GeVisitFormBlock
}) => {
  const [, night] = b.pictures
  const life = b.pictures.filter((p) => p.text)
  const brochureForm = b.brochure ? await getForm('Brochure request') : null
  const top = (
    <>
      <h1>{b.name}</h1>
      <p className="where">{b.address}</p>
      <p>{b.text}</p>
      <div className="sk-row">
        {b.flats.length > 0 && (
          <a className="sk-btn" href="#plans">
            Walk through the flats
          </a>
        )}
        {b.brochure && (
          <a className="sk-link" href="#brochure">
            Get the brochure
          </a>
        )}
      </div>
    </>
  )
  return (
    <main>
      <ForGoogle
        data={[
          complex(b),
          crumbs([
            ['Projects', '/projects'],
            [b.name, b.url],
          ]),
          ...(b.questions.length ? [questions(b.questions)] : []),
        ]}
      />
      <Rise />
      {b.code ? (
        <Solo code={b.code} name={`${b.name}, ${b.area}`}>
          {top}
        </Solo>
      ) : (
        <section className="sk-hero sk-solo photo" data-night="true">
          <Image
            alt={b.pictures[0].alt}
            fill
            priority
            quality={82}
            sizes="100vw"
            src={b.pictures[0].src}
          />
          <div className="sk-solo-t">{top}</div>
        </section>
      )}
      <dl className="sk-bar">
        {(
          [
            [String(b.homes), 'flats'],
            [sizeRange(b), 'square feet'],
            [String(b.levels), 'levels'],
            [String(b.parking), 'car parks'],
            [STAGE[b.stage], 'project'],
          ] as [string, string][]
        )
          .filter(([v]) => v && v !== '0')
          .map(([v, k]) => (
            <div key={k}>
              <dd>{v}</dd>
              <dt>{k}</dt>
            </div>
          ))}
      </dl>

      <section className="sk-intro">
        <div className="sk-wrap">
          <h2 data-rise>{b.line}</h2>
          <div className="sk-intro-in">
            <div data-rise>
              <Paragraphs text={b.about} />
            </div>
            <dl data-rise>
              {b.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="Pictures">
        <Gallery name={b.name} pics={b.pictures}>
          <h2>
            From the street
            <br />
            <em className="sk-em">to the roof.</em>
          </h2>
        </Gallery>
      </section>

      {b.storeys.length > 1 && (
        <section id="floors">
          <Floors name={b.name} storeys={b.storeys}>
            <h2>
              Floor
              <br />
              <em className="sk-em">by floor.</em>
            </h2>
          </Floors>
        </section>
      )}

      {b.flats.length > 0 && (
        <section className="sk-plans" id="plans">
          <div className="sk-wrap">
            <div className="sk-head" data-rise>
              <h2>
                {b.flats.length} floor plans
                <br />
                <em className="sk-em">you can walk into.</em>
              </h2>
              <p>
                Choose a type and look into its rooms. The smallest flat has{' '}
                {nf(Math.min(...b.flats.map((f) => f.size)))} square feet, the largest{' '}
                {nf(Math.max(...b.flats.map((f) => f.size)))}.
              </p>
            </div>
            <Plans buildings={[b]} note={NOTE} />
          </div>
        </section>
      )}

      {life.length > 2 && (
        <section id="life">
          <Life items={life.map((p) => ({ title: p.label, text: p.text, pic: p }))}>
            <h2>
              Shared by
              <br />
              <em className="sk-em">every family here.</em>
            </h2>
          </Life>
        </section>
      )}
      {b.amenities.length > 0 && (
        <section className="sk-has-all">
          <div className="sk-wrap">
            <h2 data-rise>In the building</h2>
            <ul data-rise>
              {b.amenities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {b.film && (
        <section aria-label={`Film of ${b.name}`}>
          <Walk label={`Film of ${b.name}`} poster={(night || b.pictures[0]).src} src={b.film}>
            <h2>
              A short walk
              <br />
              <em className="sk-em">through {b.name}.</em>
            </h2>
          </Walk>
        </section>
      )}

      {b.near.length > 0 && (
        <section className="sk-where" id="places">
          <div className="sk-wrap">
            <div className="sk-head" data-rise>
              <h2>
                What is
                <br />
                <em className="sk-em">around you.</em>
              </h2>
            </div>
            <Places buildings={[b]} />
          </div>
        </section>
      )}

      {b.specs.length > 0 && (
        <section className="sk-specs" id="included">
          <div className="sk-wrap">
            <h2 data-rise>
              What comes
              <br />
              <em className="sk-em">with your flat.</em>
            </h2>
            <dl>
              {b.specs.map(([k, v]) => (
                <div data-rise key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {b.brochure && (
        <section className="sk-paper" id="brochure">
          {night && <Image alt="" fill quality={82} sizes="100vw" src={night.src} />}
          <div className="sk-wrap">
            <div data-rise>
              <h2>
                Take the plans
                <br />
                <em className="sk-em">home with you.</em>
              </h2>
              <p>
                The brochure of {b.name} has every flat type, the floors, the materials and the
                pictures.
              </p>
            </div>
            <div className="sk-form">
              <Brochure
                fields={formFields(brochureForm)}
                file={b.brochure}
                formId={brochureForm?.id ?? null}
                project={b.name}
              />
            </div>
          </div>
        </section>
      )}

      {b.questions.length > 0 && (
        <Faq
          heading={
            <h2>
              Questions about
              <br />
              <em className="sk-em">{b.name}.</em>
            </h2>
          }
          items={b.questions}
        />
      )}
      {visit && <VisitSection block={visit} buildings={[b]} />}

      {next && (
        <Link className="sk-next" href={next.url}>
          <span className="sk-wrap">
            <span>
              Next project
              <b>{next.name}</b>
              {next.area}
            </span>
            {next.code && <Cut alt="" code={next.code} />}
          </span>
        </Link>
      )}
    </main>
  )
}
