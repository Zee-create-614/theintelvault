"use client";
import Link from "next/link";
import { articles } from "./articles-data";

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/95 backdrop-blur border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Intel Vault" className="h-10 w-10" />
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                THE INTEL VAULT
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-red-500 font-semibold -mt-0.5">
                Breaking News & Intelligence
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-neutral-400 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-sm text-red-500 font-semibold">Articles</span>
            <div className="flex items-center gap-2">
              <span className="live-dot w-2 h-2 rounded-full bg-red-600 inline-block"></span>
              <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">Live</span>
            </div>
            <a
              href="https://x.com/TheIntelVault"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-4 py-2 rounded transition-colors"
            >
              Follow on 𝕏
            </a>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-28 pb-12 px-4 border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3 h-3 rounded-full bg-red-600 inline-block"></span>
            <h1 className="text-4xl font-bold text-white">Latest Articles</h1>
          </div>
          <p className="text-lg text-neutral-400 max-w-2xl">
            In-depth analysis and breaking news coverage from our editorial team. 
            Professional journalism without the spin.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link key={article.slug} href={`/articles/${article.slug}`}>
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6 hover:border-red-600/30 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getCategoryColor(article.category)}`}>
                      {article.category}
                    </span>
                    <span className="text-xs text-neutral-500">{formatDate(article.date)}</span>
                  </div>
                  
                  <h2 className="text-lg font-bold text-white mb-3 group-hover:text-red-500 transition-colors line-clamp-2">
                    {article.title}
                  </h2>
                  
                  <p className="text-neutral-400 text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-neutral-300">
                      By {article.author}
                    </span>
                    <span className="text-red-500 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      Read →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] py-8 px-4 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Intel Vault" className="h-6 w-6" />
            <span className="text-sm font-bold text-neutral-500">THE INTEL VAULT</span>
          </div>
          <p className="text-xs text-neutral-600">
            © 2026 The Intel Vault. All rights reserved.
          </p>
          <a
            href="https://x.com/TheIntelVault"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 hover:text-red-500 transition-colors"
          >
            @TheIntelVault
          </a>
        </div>
      </footer>
    </div>
  );
}

function getCategoryColor(category: string) {
  switch (category) {
    case 'Breaking':
      return 'bg-red-600/20 text-red-400';
    case 'Geopolitical':
      return 'bg-blue-600/20 text-blue-400';
    case 'Security':
      return 'bg-orange-600/20 text-orange-400';
    case 'Policy':
      return 'bg-purple-600/20 text-purple-400';
    default:
      return 'bg-neutral-600/20 text-neutral-400';
  }
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}