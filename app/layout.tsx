import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: '我的博客',
  description: '分享技术与生活',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <nav className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600">
              我的博客
            </Link>
            <div className="flex gap-6">
              <Link href="/" className="text-gray-600 hover:text-blue-600">
                首页
              </Link>
              <Link href="/categories" className="text-gray-600 hover:text-blue-600">
                分类
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-blue-600">
                关于
              </Link>
            </div>
          </nav>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="border-t bg-white mt-16">
          <div className="max-w-4xl mx-auto px-4 py-6 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} 我的博客. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}
