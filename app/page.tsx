export default function Home() {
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

      {/* Hero */}
      <section className="pt-28 pb-20 px-4">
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

      {/* Latest Feed CTA */}
      <section className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Get Intel First
          </h3>
          <p className="text-neutral-400 mb-8 text-lg">
            Follow us on 𝕏 for real-time breaking news alerts. We are the source.
          </p>
          <a
            href="https://x.com/TheIntelVault"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-black font-bold text-lg px-8 py-4 rounded-lg hover:bg-neutral-200 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Follow @TheIntelVault
          </a>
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
            © {new Date().getFullYear()} The Intel Vault. All rights reserved.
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
