import Link from 'next/link'
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi'

export default function Blog() {
  const blogPosts = [
    {
      title: '10 Essential Trading Tips for Beginners',
      date: '2024-01-12',
      author: 'John Smith',
      excerpt: 'Learn the essential tips every beginner trader should know before starting their trading journey.',
      category: 'Trading Tips',
      readTime: '5 min read'
    },
    {
      title: 'Understanding Market Volatility',
      date: '2024-01-08',
      author: 'Sarah Johnson',
      excerpt: 'A comprehensive guide to understanding market volatility and how to trade during volatile periods.',
      category: 'Market Analysis',
      readTime: '8 min read'
    },
    {
      title: 'Risk Management Strategies That Work',
      date: '2024-01-05',
      author: 'Mike Davis',
      excerpt: 'Discover proven risk management strategies that professional traders use to protect their capital.',
      category: 'Risk Management',
      readTime: '6 min read'
    },
    {
      title: 'The Psychology of Trading',
      date: '2024-01-01',
      author: 'John Smith',
      excerpt: 'Explore the psychological aspects of trading and learn how to develop the right mindset for success.',
      category: 'Trading Psychology',
      readTime: '7 min read'
    },
    {
      title: 'Technical Indicators Explained',
      date: '2023-12-28',
      author: 'Sarah Johnson',
      excerpt: 'A detailed explanation of the most popular technical indicators and how to use them effectively.',
      category: 'Technical Analysis',
      readTime: '10 min read'
    },
    {
      title: 'Cryptocurrency Trading Guide',
      date: '2023-12-25',
      author: 'Mike Davis',
      excerpt: 'Everything you need to know about trading cryptocurrencies, from basics to advanced strategies.',
      category: 'Cryptocurrency',
      readTime: '9 min read'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Trading Blog</h1>
          <p className="text-xl text-blue-100">
            Read expert insights, trading tips, and market analysis from our team of professional traders.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-gray-50 rounded-lg p-8 mb-12">
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Featured
              </span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                {blogPosts[0].category}
              </span>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">{blogPosts[0].title}</h2>
            <div className="flex items-center space-x-4 text-gray-600 mb-4">
              <span className="flex items-center">
                <FiUser className="mr-1" size={16} />
                {blogPosts[0].author}
              </span>
              <span className="flex items-center">
                <FiCalendar className="mr-1" size={16} />
                {new Date(blogPosts[0].date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span>{blogPosts[0].readTime}</span>
            </div>
            <p className="text-lg text-gray-700 mb-6">{blogPosts[0].excerpt}</p>
            <Link href="#" className="btn-primary inline-block">
              Read Article
            </Link>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <article key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-600">{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-semibold mb-3 text-gray-900">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span className="flex items-center">
                      <FiUser className="mr-1" size={14} />
                      {post.author}
                    </span>
                    <span className="flex items-center">
                      <FiCalendar className="mr-1" size={14} />
                      {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <Link href="#" className="text-blue-500 hover:underline font-semibold flex items-center">
                    Read More <FiArrowRight className="ml-1" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}






