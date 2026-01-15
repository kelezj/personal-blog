import Link from 'next/link'
import { getAllPosts, getAllCategories } from '@/lib/posts'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export async function generateStaticParams() {
  const categories = getAllCategories()
  return categories.map(({ category }) => ({
    category,
  }))
}

export async function generateMetadata({ params }: { params: { category: string } }) {
  const category = decodeURIComponent(params.category)
  return {
    title: `${category} | 我的博客`,
    description: `${category} 分类下的所有文章`,
  }
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = decodeURIComponent(params.category)
  const posts = getAllPosts().filter(post => post.category === category)

  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">分类：{category}</h1>
      <p className="text-gray-500 mb-8">{posts.length} 篇文章</p>

      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.slug} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
            <Link href={`/posts/${post.slug}`}>
              <h2 className="text-xl font-semibold text-gray-900 hover:text-blue-600 mb-2">
                {post.title}
              </h2>
            </Link>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
              <time dateTime={post.date}>
                {format(new Date(post.date), 'yyyy年MM月dd日', { locale: zhCN })}
              </time>
            </div>
            {post.excerpt && (
              <p className="text-gray-600">{post.excerpt}</p>
            )}
          </article>
        ))}
      </div>

      <div className="mt-8">
        <Link href="/categories" className="text-blue-600 hover:underline">
          &larr; 返回所有分类
        </Link>
      </div>
    </div>
  )
}
