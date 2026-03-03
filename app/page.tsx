"use client";
import { useEffect } from "react";
import Link from "next/link";
import { articles } from "./articles/articles-data";

export default function Home() {
  useEffect(() => {
    // Load Twitter widget script
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/95 backdrop-blur border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Intel Vault" className="h-10 w-10" />
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                THE INTEL VAULT
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-red-500 font-semibold -mt-0.5">
                Breaking News & Intelligence
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/articles" className="text-sm text-neutral-300 hover:text-white transition-colors font-medium">
              Articles
            </Link>
            <div className="flex items-center gap-2">
              <span className="live-dot w-2 h-2 rounded-full bg-red-600 inline-block"></span>
              <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">Live</span>
            </div>
            <a href="#alerts" className="hidden sm:inline-block border border-red-600 text-red-500 hover:bg-red-600 hover:text-white text-sm font-bold px-4 py-2 rounded transition-colors">
              Get Alerts
            </a>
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

      {/* Hero */}
      <section className="pt-28 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 rounded-full px-4 py-1.5 mb-8">
            <span className="live-dot w-2 h-2 rounded-full bg-red-600 inline-block"></span>
            <span className="text-sm font-semibold text-red-500">LIVE COVERAGE</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6">
            No Spin.<br />No Delay.<br />
            <span className="text-red-600">Just Intel.</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Real-time breaking news, geopolitical analysis, and global security updates — 
            delivered the moment it happens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://x.com/TheIntelVault"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors shadow-lg shadow-red-600/20"
            >
              Follow @TheIntelVault →
            </a>
            <a
              href="#alerts"
              className="border border-neutral-700 hover:border-red-600 text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors"
            >
              Get Breaking Alerts
            </a>
          </div>
        </div>
      </section>

      {/* Live Feed */}
      <section className="py-16 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span className="live-dot w-3 h-3 rounded-full bg-red-600 inline-block"></span>
            <h3 className="text-2xl font-bold text-white">Live Feed</h3>
            <span className="text-sm text-neutral-500">— Latest updates from @TheIntelVault</span>
          </div>
          <div className="rounded-xl overflow-hidden border border-[#1a1a1a] bg-[#0a0a0a]">
            <a
              className="twitter-timeline"
              data-theme="dark"
              data-chrome="noheader nofooter noborders transparent"
              data-height="800"
              data-link-color="#dc2626"
              href="https://twitter.com/TheIntelVault"
            >
              Loading live feed...
            </a>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-3xl font-bold text-white mb-2">Latest Articles</h3>
              <p className="text-neutral-400">In-depth analysis from our editorial team</p>
            </div>
            <Link 
              href="/articles" 
              className="text-red-500 hover:text-red-400 font-semibold flex items-center gap-2 group transition-colors"
            >
              View All Articles 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article) => (
              <Link key={article.slug} href={`/articles/${article.slug}`}>
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6 hover:border-red-600/30 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getCategoryColor(article.category)}`}>
                      {article.category}
                    </span>
                    <span className="text-xs text-neutral-500">{formatDate(article.date)}</span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-white mb-3 group-hover:text-red-500 transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  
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

      {/* Email Signup */}
      <section id="alerts" className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-[#111111] to-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 rounded-full px-3 py-1 mb-6">
              <span className="text-xs font-semibold text-red-500">🔔 BREAKING NEWS ALERTS</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-3">
              Never Miss a Story
            </h3>
            <p className="text-neutral-400 mb-8">
              Get breaking news delivered straight to your inbox. No spam. No fluff. Just intel — the second it drops.
            </p>
            <EmailSignup />
          </div>
        </div>
      </section>

      {/* What We Cover */}
      <section className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            What We Cover
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🌍",
                title: "Geopolitical Intel",
                desc: "Military movements, diplomatic shifts, and breaking geopolitical developments before they hit mainstream.",
              },
              {
                icon: "⚡",
                title: "Breaking News",
                desc: "First on the ground. We report what's happening in real-time — no waiting for editorial approval.",
              },
              {
                icon: "🔒",
                title: "Security & Defense",
                desc: "Global security threats, defense operations, and intelligence community developments.",
              },
              {
                icon: "🏛️",
                title: "Government & Policy",
                desc: "Executive actions, legislative battles, and policy decisions that shape the world.",
              },
              {
                icon: "💥",
                title: "Conflict Zones",
                desc: "Frontline reporting from active conflict zones — verified intel, not speculation.",
              },
              {
                icon: "📊",
                title: "Data & Analysis",
                desc: "Numbers tell the story. We back every report with data, context, and historical precedent.",
              },
            ].map((item, i) => (
              <div key={i} className="news-card rounded-xl p-6">
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tip Line */}
      <section className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            📡 Got a Tip?
          </h3>
          <p className="text-neutral-400 mb-6">
            If you have breaking news, leaked documents, or verified intel — we want to hear from you.
          </p>
          <a
            href="mailto:contact@theintelvault.com"
            className="inline-block border border-neutral-700 hover:border-red-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            contact@theintelvault.com
          </a>
          <p className="text-xs text-neutral-600 mt-3">All tips are reviewed. Sources protected.</p>
        </div>
      </section>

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
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function EmailSignup() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const btn = form.querySelector("button") as HTMLButtonElement;
    const msg = document.getElementById("signup-msg");
    
    btn.disabled = true;
    btn.textContent = "Subscribing...";
    
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (msg) {
        msg.textContent = data.ok ? "✅ You're in. Watch your inbox." : data.error || "Something went wrong.";
        msg.className = data.ok ? "text-sm mt-3 text-green-500" : "text-sm mt-3 text-red-500";
      }
      if (data.ok) form.reset();
    } catch {
      if (msg) {
        msg.textContent = "Something went wrong. Try again.";
        msg.className = "text-sm mt-3 text-red-500";
      }
    }
    btn.disabled = false;
    btn.textContent = "Subscribe";
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        name="email"
        required
        placeholder="your@email.com"
        className="flex-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-colors"
      />
      <button
        type="submit"
        className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
      >
        Subscribe
      </button>
      <p id="signup-msg" className="text-sm mt-1 hidden sm:block absolute"></p>
    </form>
  );
}
