import Link from 'next/link'
import { getAllCategories } from '@/lib/posts'

export const metadata = {
  title: '分类 | 我的博客',
  description: '浏览所有文章分类',
}

export default function CategoriesPage() {
  const categories = getAllCategories()

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">文章分类</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map(({ category, count }) => (
          <Link
            key={category}
            href={`/categories/${category}`}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow text-center"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{category}</h2>
            <p className="text-gray-500">{count} 篇文章</p>
          </Link>
        ))}
      </div>

      {categories.length === 0 && (
        <p className="text-gray-500 text-center py-12">
          暂无分类
        </p>
      )}
    </div>
  )
}
