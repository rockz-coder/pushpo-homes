import configPromise from '@payload-config'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import RichText from '@/components/RichText'
import { ArticleCards, Day, getArticles } from '@/components/skyline/articles'
import { picture } from '@/components/skyline/data'
import { crumbs, ForGoogle } from '@/components/skyline/parts'
import { Rise } from '@/components/skyline/Rise'
import { generateMeta } from '@/utilities/generateMeta'
import { getServerSideURL } from '@/utilities/getURL'

/* Pushpo: one article, /media/<slug>. Admin → Articles. The list /media is a normal page. */

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }))
}

const bySlug = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: { slug: { equals: slug } },
  })
  return docs[0] || null
})

export default async function Page({ params }: Args) {
  const slug = decodeURIComponent((await params).slug)
  const url = `/media/${slug}`
  const { isEnabled: draft } = await draftMode()
  const post = await bySlug(slug)
  if (!post) return <PayloadRedirects url={url} />
  const others = (await getArticles()).filter((p) => p.id !== post.id).slice(0, 2)
  const pic = picture(post.heroImage)
  const company = { '@type': 'Organization', name: 'Pushpo Homes Ltd.' }
  return (
    <main className="sk-article">
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}
      <ForGoogle
        data={[
          crumbs([
            ['Media', '/media'],
            [post.title, url],
          ]),
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.meta?.description || undefined,
            datePublished: post.publishedAt || undefined,
            dateModified: post.updatedAt,
            image: pic ? new URL(pic.src, getServerSideURL()).href : undefined,
            author: company,
            publisher: company,
          },
        ]}
      />
      <Rise />
      <header>
        <div className="sk-wrap">
          <h1>{post.title}</h1>
          <p>
            <Link className="sk-link" href="/media">
              All articles
            </Link>
            <Day iso={post.publishedAt} />
          </p>
        </div>
        {pic && (
          <figure>
            <Image alt={pic.alt} fill priority quality={82} sizes="100vw" src={pic.src} />
          </figure>
        )}
      </header>
      <div className="sk-text">
        <div className="sk-wrap">
          <RichText data={post.content} enableGutter={false} enableProse={false} />
        </div>
      </div>
      {others.length > 0 && (
        <section className="sk-news">
          <div className="sk-wrap">
            <h2>Read next</h2>
            <ArticleCards posts={others} />
          </div>
        </section>
      )}
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug)
  return {
    ...(await generateMeta({ doc: await bySlug(slug) })),
    alternates: { canonical: `/media/${slug}` },
  }
}
