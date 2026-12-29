import configPromise from '@payload-config'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import type { Post } from '@/payload-types'

import { picture } from './data'

/* Pushpo: articles (Admin → Posts), shown at /media and /media/<slug>. */
export type Article = Pick<
  Post,
  'id' | 'title' | 'slug' | 'publishedAt' | 'heroImage' | 'meta' | 'updatedAt'
>

export const getArticles = cache(async (): Promise<Article[]> => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 200,
    overrideAccess: false,
    pagination: false,
    sort: '-publishedAt',
    select: {
      title: true,
      slug: true,
      publishedAt: true,
      heroImage: true,
      meta: true,
      updatedAt: true,
    },
  })
  return docs as Article[]
})

export const Day: React.FC<{ iso?: string | null }> = ({ iso }) =>
  iso ? (
    <time dateTime={iso}>
      {new Date(iso).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Dhaka',
      })}
    </time>
  ) : null

export const ArticleCards: React.FC<{ posts: Article[] }> = ({ posts }) => (
  <ul className="sk-cards">
    {posts.map((p) => {
      const pic = picture(p.heroImage)
      return (
        <li data-rise key={p.id}>
          <Link href={`/media/${p.slug}`}>
            <span className="p">
              {pic && (
                <Image
                  alt=""
                  fill
                  quality={82}
                  sizes="(max-width: 760px) 100vw, 50vw"
                  src={pic.src}
                />
              )}
            </span>
            <h3>{p.title}</h3>
            {p.meta?.description && <p>{p.meta.description}</p>}
            <Day iso={p.publishedAt} />
          </Link>
        </li>
      )
    })}
  </ul>
)
