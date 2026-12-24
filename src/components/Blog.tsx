import Link from 'next/link'
import type { CV } from '@/types'
import type { PostMeta } from '@/lib/posts'

export default function Blog({
  blog,
  posts,
  email,
}: {
  blog: CV['blog']
  posts: PostMeta[]
  email: string
}) {
  const soon = blog.filter(post => post.badge === 'soon')

  return (
    <section className="sec blk" id="sec-blog">
      <h2 className="disp secTitle">Writing</h2>
      <p className="deck" style={{ marginBottom: 40 }}>
        Engineering essays on distributed systems, Gen AI, and the hard lessons from production at scale.
      </p>

      {posts.length === 0 && (
        <p className="empty">
          I&apos;m working on a series of deep-dives on the systems I&apos;ve built — the decisions, the trade-offs, and what I&apos;d do differently with hindsight. First posts dropping soon.{' '}
          <a href={`mailto:${email}`}>Drop me a line</a> and I&apos;ll let you know when they&apos;re live.
        </p>
      )}

      {posts.map(post => (
        <div key={post.slug} className="post-row">
          <span>{post.dateLabel}<br />{post.readTime}</span>
          <div>
            <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
            <p>{post.excerpt}</p>
          </div>
        </div>
      ))}

      {soon.length > 0 && (
        <>
          <h3 className="queueHead">In the queue</h3>
          <ul className="queue">
            {soon.map(post => (
              <li key={post.title}>
                <b>{post.title}</b>
                {post.excerpt}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
