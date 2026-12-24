import { ImageResponse } from 'next/og'
import { getAllPostMeta, getPost } from '@/lib/posts'

export const alt = 'Blog post on amit-das.com'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const dynamic = 'force-static'

export function generateStaticParams() {
  return getAllPostMeta().map(post => ({ slug: post.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  const title = post?.title ?? 'Writing'
  const deck = post?.deck ?? ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#ff3b1d',
          padding: '64px 80px',
          borderTop: '14px solid #000000',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              letterSpacing: 4,
              color: '#ffffff',
              background: '#000000',
              padding: '8px 18px',
              borderRadius: 0,
            }}
          >
            WRITING
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: '#000000' }}>
            {post?.readTime ?? ''}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 55 ? 60 : 72,
              fontWeight: 700,
              color: '#000000',
              lineHeight: 1.15,
            }}
          >
            {title}
          </div>
          {deck && (
            <div style={{ display: 'flex', fontSize: 30, color: '#000000', marginTop: 22 }}>
              {deck.length > 110 ? `${deck.slice(0, 110)}…` : deck}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 5, color: '#000000' }}>
          AMIT-DAS.COM
        </div>
      </div>
    ),
    size,
  )
}
