import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export default function Home() {
  const posts = getAllPosts()

  return (
    <div>
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-4">欢迎来到我的博客</h1>
        <p className="text-gray-600 text-lg">
          在这里分享技术文章、学习心得和生活感悟
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">最新文章</h2>
        <div className="space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <Link href={`/posts/${post.slug}`}>
                <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 mb-2">
                  {post.title}
                </h3>
              </Link>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <time dateTime={post.date}>
                  {format(new Date(post.date), 'yyyy年MM月dd日', { locale: zhCN })}
                </time>
                {post.category && (
                  <Link
                    href={`/categories/${post.category}`}
                    className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded hover:bg-blue-100"
                  >
                    {post.category}
                  </Link>
                )}
              </div>
              {post.excerpt && (
                <p className="text-gray-600">{post.excerpt}</p>
              )}
              {post.tags && post.tags.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="text-gray-500 text-center py-12">
            暂无文章，快来写第一篇吧！
          </p>
        )}
      </section>
    </div>
  )
}
