"use client";
import Link from "next/link";
import { articles } from "../articles-data";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [articleContent, setArticleContent] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const article = articles.find(a => a.slug === slug);
  
  if (!article) {
    notFound();
  }

  useEffect(() => {
    // Load article content from markdown file
    fetch(`/api/articles/${slug}`)
      .then(res => res.text())
      .then(content => {
        // Parse markdown content (simple implementation)
        const contentWithoutFrontmatter = content.replace(/^---[\s\S]*?---\n/, '');
        const htmlContent = contentWithoutFrontmatter
          .replace(/^# (.+)$/gm, '<h1 class="text-4xl font-bold text-white mb-6">$1</h1>')
          .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold text-white mb-4 mt-8">$1</h2>')
          .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold text-white mb-3 mt-6">$1</h3>')
          .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>')
          .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
          .replace(/\n\n/g, '</p><p class="text-neutral-300 leading-relaxed mb-4">')
          .replace(/^(.+)$/gm, (match) => {
            if (match.startsWith('<h') || match.startsWith('</p>') || match.startsWith('<p')) {
              return match;
            }
            return `<p class="text-neutral-300 leading-relaxed mb-4">${match}</p>`;
          });
        
        setArticleContent(htmlContent);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [slug]);

  const relatedArticles = articles
    .filter(a => a.slug !== slug && a.category === article.category)
    .slice(0, 3);

  const shareUrl = `https://theintelvault.com/articles/${slug}`;
  const shareText = `${article.title} - The Intel Vault`;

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
            <Link href="/articles" className="text-sm text-neutral-400 hover:text-white transition-colors">
              Articles
            </Link>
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

      {/* Back to Articles */}
      <section className="pt-28 pb-6 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/articles" className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
            ← Back to Articles
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="pb-8 px-4 border-b border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded text-sm font-semibold ${getCategoryColor(article.category)}`}>
              {article.category}
            </span>
            <span className="text-sm text-neutral-500">{formatDate(article.date)}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            {article.title}
          </h1>
          
          <p className="text-lg text-neutral-400 leading-relaxed mb-6">
            {article.excerpt}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-neutral-300 font-medium">By {article.author}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm text-neutral-500">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1a1a1a] hover:bg-red-600 text-white text-sm px-3 py-1.5 rounded transition-colors"
              >
                𝕏 Twitter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
              <p className="text-neutral-400 mt-4">Loading article...</p>
            </div>
          ) : (
            <div 
              className="prose prose-invert prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: articleContent }}
            />
          )}
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-12 px-4 border-t border-[#1a1a1a]">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <Link key={relatedArticle.slug} href={`/articles/${relatedArticle.slug}`}>
                  <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4 hover:border-red-600/30 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getCategoryColor(relatedArticle.category)}`}>
                        {relatedArticle.category}
                      </span>
                      <span className="text-xs text-neutral-500">{formatDate(relatedArticle.date)}</span>
                    </div>
                    
                    <h4 className="text-sm font-bold text-white mb-2 group-hover:text-red-500 transition-colors line-clamp-2">
                      {relatedArticle.title}
                    </h4>
                    
                    <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] py-8 px-4">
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
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}