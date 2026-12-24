import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPostMeta, getPost } from '@/lib/posts'
import Mermaid from '@/components/Mermaid'
import PostBar from '@/components/PostBar'
import cv from '@/data/cv.json'

export function generateStaticParams() {
  return getAllPostMeta().map(post => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: 'Not found' }
  return {
    title: `${post.title} — Amit Das`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date || undefined,
    },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const others = getAllPostMeta().filter(other => other.slug !== post.slug)

  return (
    <div className="postPage">
      <PostBar markdown={post.raw} />

      <header className="head red">
        <p className="meta">
          {post.dateLabel && `${post.dateLabel}, `}
          {post.readTime}
        </p>
        <h1 className="disp">{post.title}</h1>
        {post.deck && <p className="lede">{post.deck}</p>}
        {post.tags.length > 0 && <p className="tags">{post.tags.join(', ')}</p>}
      </header>

      <div className="postBody wht">
        <aside className="toc">
          {post.toc.length > 0 && (
            <nav aria-label="On this page">
              <b>On this page</b>
              <ul>
                {post.toc.map(item => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
        <article className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </div>

      {others.length > 0 && (
        <section className="end blk">
          <h2 className="disp secTitle">Read next</h2>
          {others.map(other => (
            <div key={other.slug} className="post-row">
              <span>{other.dateLabel}<br />{other.readTime}</span>
              <div>
                <Link href={`/blog/${other.slug}/`}>{other.title}</Link>
                <p>{other.excerpt}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      <footer className="end red">
        <h2 className="disp secTitle">Let&apos;s talk</h2>
        <a className="mail" href={`mailto:${cv.personal.email}`}>Reply by email</a>
        <div className="links">
          <Link href="/#sec-blog">Back to writing</Link>
          <Link href="/">Home</Link>
        </div>
      </footer>

      {post.hasDiagram && <Mermaid />}
    </div>
  )
}
