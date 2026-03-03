export interface Article {
  title: string;
  slug: string;
  author: string;
  date: string;
  category: string;
  excerpt: string;
}

export const articles: Article[] = [
  {
    title: "Iran Tensions Escalate as Revolutionary Guards Deploy Additional Forces to Strait of Hormuz",
    slug: "iran-tensions-escalate-march-2026",
    author: "James Mercer",
    date: "2026-03-03",
    category: "Geopolitical",
    excerpt: "Iranian Revolutionary Guard Corps announces deployment of additional naval assets to strategic waterway amid rising regional tensions with Western allies."
  },
  {
    title: "Trump Administration Imposes 25% Tariffs on Spanish Agricultural Exports Amid Trade Dispute",
    slug: "trump-spain-trade-war-escalates",
    author: "Elena Vasquez",
    date: "2026-03-02",
    category: "Policy",
    excerpt: "New tariffs target olive oil, wine, and citrus exports as bilateral tensions reach highest point since 2018 steel disputes."
  },
  {
    title: "Major Shipping Lines Suspend Strait of Hormuz Transits Following Security Incidents",
    slug: "strait-hormuz-shipping-disrupted",
    author: "David Chen",
    date: "2026-03-01",
    category: "Security",
    excerpt: "Maersk, MSC, and CMA CGM halt Persian Gulf operations after two vessels report harassment by Iranian naval forces, driving oil prices to four-month highs."
  },
  {
    title: "Prince Andrew Arrested in Connection with Jeffrey Epstein Investigation",
    slug: "prince-andrew-arrested-epstein",
    author: "Rachel Morrison",
    date: "2026-03-01",
    category: "Breaking",
    excerpt: "Duke of York taken into custody by Metropolitan Police following new evidence uncovered in ongoing investigation into Epstein trafficking network."
  },
  {
    title: "FBI Opens Terrorism Investigation After Austin Bar Shooting Leaves 7 Dead, 12 Injured",
    slug: "austin-bar-shooting-fbi-terrorism",
    author: "James Mercer",
    date: "2026-02-28",
    category: "Breaking",
    excerpt: "Federal authorities investigate possible terrorist motives after gunman opened fire at crowded East Austin venue, marking the deadliest mass shooting in Texas since 2019."
  },
  {
    title: "Congressional Stock Trading Ban Stalls as Key Democrats Question Implementation Timeline",
    slug: "congress-stock-trading-ban-theater",
    author: "Elena Vasquez",
    date: "2026-03-02",
    category: "Policy",
    excerpt: "Bipartisan legislation faces new hurdles as House leadership raises concerns about enforcement mechanisms and transition periods for existing portfolios."
  },
  {
    title: "Biden Administration Proposes Federal AI Safety Framework Ahead of 2024 Elections",
    slug: "ai-regulation-framework-2026",
    author: "David Chen",
    date: "2026-03-03",
    category: "Policy",
    excerpt: "Commerce Department releases comprehensive AI governance proposal requiring safety testing for advanced models and establishing federal oversight authority."
  },
  {
    title: "Ukraine Launches Limited Spring Offensive as Western Military Aid Continues",
    slug: "ukraine-russia-spring-offensive-2026",
    author: "Rachel Morrison",
    date: "2026-03-01",
    category: "Geopolitical",
    excerpt: "Ukrainian forces begin coordinated operations in southeastern regions while NATO allies announce additional €15 billion military assistance package."
  }
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // Sort by date, newest first