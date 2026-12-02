export const metadata = {
  title: "Blog | Digital Marketing Insights | Linkedo",
  description:
    "Expert insights on SEO, web development, Google Ads, and digital marketing strategies to help grow your business.",
  alternates: { canonical: "/blog" },
}

import { MainShell } from "@/components/layout/main-shell"
import { Section } from "@/components/ui/section"
import { Chip } from "@/components/ui/chip"
import { Breadcrumbs } from "@/components/ui/breadcrumbs"
import { SchemaMarkup } from "@/components/seo/schema-markup"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"

const blogBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://linkedo.co.uk" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://linkedo.co.uk/blog" },
  ],
}

const categories = ["All", "SEO", "Web Development", "Google Ads", "Marketing", "Case Studies", "Industry News"]

const blogPosts = [
  {
    slug: "choosing-a-digital-marketing-agency-in-bristol",
    title: "Choosing a Digital Marketing Agency in Bristol: Questions to Ask First",
    excerpt: "Choosing a digital marketing agency in Bristol? Learn what to ask about services, account ownership, reporting, fees and contracts before signing.",
    category: "Marketing",
    date: "2026-11-29",
    readTime: "10 min read",
    image: "/blog/choosing-a-digital-marketing-agency-in-bristol/digital-marketing-agency-bristol-featured.webp",
    featured: true,
  },
  {
    "slug": "meta-ads-vs-google-ads",
    "title": "Meta Ads vs Google Ads: Which Should a UK Small Business Choose First?",
    "excerpt": "Google Ads reaches people already searching; Meta Ads finds new buyers on Facebook and Instagram. See which to start with and how to track both.",
    "category": "Marketing",
    "date": "2026-11-27",
    "readTime": "10 min read",
    "image": "/blog/meta-ads-vs-google-ads/meta-ads-vs-google-ads-featured.webp",
    "featured": true
  },
  {
    "slug": "social-media-agency-birmingham-guide",
    "title": "Choosing a Social Media Agency in Birmingham: Organic Social or Meta Ads?",
    "excerpt": "Choosing a social media agency in Birmingham? Compare organic social and Meta Ads, check account ownership, ask the right questions and track enquiries.",
    "category": "Marketing",
    "date": "2026-11-26",
    "readTime": "10 min read",
    "image": "/blog/social-media-agency-birmingham-guide/social-media-agency-birmingham-featured.webp",
    "featured": true
  },
  {
    slug: "google-ads-agency-manchester-checklist",
    title: "Hiring a Google Ads Agency in Manchester? A Practical Checklist Before You Sign",
    excerpt: "A practical checklist for Manchester businesses comparing Google Ads agencies, covering account ownership, conversion tracking, search terms, reporting and contracts.",
    category: "Google Ads",
    date: "2026-11-25",
    readTime: "11 min read",
    image: "/blog/google-ads-agency-manchester-checklist/google-ads-agency-manchester-checklist-featured.webp",
    featured: true,
  },
  {
    slug: "ecommerce-website-design-checklist-bristol",
    title: "Ecommerce Website Design Checklist for Bristol Businesses: What Your Online Shop Needs",
    excerpt: "A practical checklist for Bristol businesses planning an online shop, covering platforms, product pages, checkout, mobile design, SEO and legal information.",
    category: "Web Development",
    date: "2026-11-24",
    readTime: "12 min read",
    image: "/blog/ecommerce-website-design-checklist-bristol-featured.webp",
    featured: true,
  },
  {
    slug: "digital-marketing-west-midlands-small-business-guide",
    title: "Digital Marketing in the West Midlands: A Practical Guide for Small Businesses",
    excerpt: "A practical West Midlands digital marketing guide for small businesses: local SEO, Google Business Profile, Google Ads, social ads and what to measure.",
    category: "Marketing",
    date: "2026-11-23",
    readTime: "10 min read",
    image: "/blog/digital-marketing-west-midlands-featured.webp",
    featured: true,
  },
  {
    slug: "ppc-or-seo-first-birmingham",
    title: "PPC or SEO First? A Plain-English Guide for Birmingham Businesses",
    excerpt: "Should a Birmingham or West Midlands business start with Google Ads or SEO? A plain-English way to decide, with questions, checks and a simple 90-day plan.",
    category: "Google Ads",
    date: "2026-11-22",
    readTime: "9 min read",
    image: "/blog/ppc-or-seo-first-birmingham-featured.webp",
    featured: true
  },

  {
    slug: "seo-for-restaurants",
    title: "SEO for Restaurants: A Practical UK Local SEO Guide (Including Bristol)",
    excerpt: "A practical local SEO guide for UK restaurants: Google Business Profile, menus, reviews and your website, with a Bristol worked example.",
    category: "SEO",
    date: "2026-11-20",
    readTime: "9 min read",
    image: "/blog/seo-for-restaurants-featured.webp",
    featured: true,
  },

  {
    slug: "seo-for-small-businesses",
    title: "SEO for Small Businesses: A Practical UK Guide (With Leicestershire and Newcastle Examples)",
    excerpt: "A plain-English SEO plan for UK small businesses: Google Business Profile, service pages, content and tracking, with Leicestershire and Newcastle examples.",
    category: "SEO",
    date: "2026-11-21",
    readTime: "10 min read",
    image: "/blog/seo-for-small-businesses-featured.webp",
  },
  {
    slug: "what-is-ai-seo",
    title: "What Is AI SEO: A Practical Guide for UK Small Businesses in 2026",
    excerpt: "A beginner-friendly guide to improving visibility in Google and AI search tools.",
    category: "SEO",
    date: "2026-09-20",
    readTime: "12 min read",
    image: "/blog/what-is-ai-seo/ai-seo-hero.webp",
  },
  {
    slug: "seo-trends-2026",
    title: "SEO Trends 2026: What UK Small Businesses Need to Know",
    excerpt: "Explore SEO trends 2026 for UK small businesses. Learn about AI search, local SEO, Google rankings and practical steps to improve visibility.",
    category: "SEO",
    date: "2026-11-17",
    readTime: "12 min read",
    image: "/blog/seo-trends-2026-featured.webp",
  },
  {
    slug: "why-not-ranking-on-google-2026",
    title: "Why Your Business Is Not Ranking on Google in 2026 (And How to Fix It Fast)",
    excerpt:
      "Google's most volatile core update ever reshuffled 80% of top-3 rankings. Here are the seven specific, fixable reasons businesses lose visibility in 2026.",
    category: "SEO",
    date: "2026-10-10",
    readTime: "9 min read",
    image: "/blog/why-not-ranking-on-google-2026/hero.webp",
  },
  {
    slug: "how-to-choose-an-seo-agency-in-birmingham",
    title: "How to Choose an SEO Agency in Birmingham: A Practical UK Checklist",
    excerpt:
      "This guide explains how to choose an SEO agency in Birmingham. It covers the checks to run, the questions to ask, the red flags to avoid and what honest pricing looks like.",
    category: "SEO",
    date: "2026-11-12",
    readTime: "7 min read",
    image: "/seo-analytics-dashboard.webp",
  },
  {
    slug: "how-to-choose-an-seo-agency-in-newcastle",
    title: "How to Choose an SEO Agency in Newcastle and Gateshead: A Practical UK Checklist",
    excerpt: "A practical checklist for Newcastle and Gateshead businesses choosing an SEO agency: questions to ask, red flags, reporting, contracts and local SEO.",
    category: "SEO",
    date: "2026-11-20",
    readTime: "10 min read",
    image: "/blog/how-to-choose-seo-agency-newcastle-featured.webp",
  },
  {
    slug: "how-to-choose-an-seo-agency-in-leicester",
    title: "How to Choose an SEO Agency in Leicester: 2026 Checklist",
    excerpt:
      "A practical guide to comparing SEO agencies in Leicester, with checks for local SEO, pricing, reporting, contracts and AI search.",
    category: "SEO",
    date: "2026-11-17",
    readTime: "10 min read",
    image: "/blog/choose-seo-agency-leicester-featured.webp",
  },
  {
    slug: "aeo-for-leicester-businesses",
    title: "What Is AEO (Answer Engine Optimisation) and How to Choose an Agency in Leicester",
    excerpt: "Learn what answer engine optimisation (AEO) means for Leicester businesses, how it works with SEO, and what to ask an AEO agency before hiring one.",
    category: "SEO",
    date: "2026-11-19",
    readTime: "10 min read",
    image: "/blog/aeo-leicester-featured.webp",
  },
  {
    slug: "seo-conversion-rate",
    title: "SEO Conversion Rate: How to Turn Organic Traffic Into Leads",
    excerpt: "Learn how to calculate your SEO conversion rate, track enquiries in GA4 and turn organic traffic into more leads for your UK service or local business.",
    category: "SEO",
    date: "2026-11-19",
    readTime: "13 min read",
    image: "/blog/seo-conversion-rate-featured.webp",
  },
]

export default function BlogPage() {
  return (
    <MainShell>
      <SchemaMarkup schema={blogBreadcrumbSchema} />
      <div className="pt-20 pb-12 md:pt-24 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Blog" }]} className="mb-6" />
        </div>
        <Section
          eyebrow="Blog"
          title="Insights & Strategies"
          titleAs="h1"
          description="Expert advice, industry insights, and proven strategies to grow your business online."
          className="mb-12 md:mb-16"
        />

        {/* Featured Post */}
        {blogPosts[0].featured && (
          <div className="mb-12 md:mb-16">
            <Link
              href={`/blog/${blogPosts[0].slug}`}
              className="block group rounded-xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] overflow-hidden">
                  <img
                    src={blogPosts[0].image || "/placeholder.svg"}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Chip variant="primary" className="absolute top-4 left-4">
                    Featured
                  </Chip>
                </div>
                <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                  <Chip variant="secondary" className="mb-4 w-fit">
                    {blogPosts[0].category}
                  </Chip>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors text-balance">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed line-clamp-3">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      <span>{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} />
                      <span>{blogPosts[0].readTime}</span>
                    </div>
                  </div>
                  <span className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                    Read Article <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.slice(1).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden bg-muted">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 sm:p-6">
                <Chip variant="secondary" className="mb-3">
                  {post.category}
                </Chip>
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2 text-balance">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-3 sm:gap-4 text-xs text-muted-foreground flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MainShell>
  )
}
