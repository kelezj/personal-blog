export const metadata = {
  title: '关于 | 我的博客',
  description: '关于博主和这个博客',
}

export default function AboutPage() {
  return (
    <div className="prose max-w-none">
      <h1>关于我</h1>

      <p>
        欢迎来到我的个人博客！我是一名热爱技术的开发者。
      </p>

      <h2>关于这个博客</h2>
      <p>
        这个博客用于记录我的技术学习、项目经验和生活感悟。
        希望我的分享能对你有所帮助。
      </p>

      <h2>技术栈</h2>
      <ul>
        <li>Next.js 14 (App Router)</li>
        <li>TypeScript</li>
        <li>Tailwind CSS</li>
        <li>Markdown</li>
      </ul>

      <h2>联系方式</h2>
      <p>
        如果你有任何问题或建议，欢迎通过以下方式联系我：
      </p>
      <ul>
        <li>Email: your-email@example.com</li>
        <li>GitHub: github.com/yourusername</li>
      </ul>
    </div>
  )
}
