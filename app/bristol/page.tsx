import type { Metadata } from "next"
import Image from "next/image"
import {
  Section } from "@/components/ui/section"
import { ServiceCard } from "@/components/ui/service-card"
import { AnimatedButton } from "@/components/ui/animated-button"
import { SchemaMarkup } from "@/components/seo/schema-markup"
import { FAQAccordion } from "@/components/ui/faq-accordion"
import { Breadcrumbs } from "@/components/ui/breadcrumbs"
import { RelatedLinks } from "@/components/ui/related-links"
import Link from "next/link"
import {
  ArrowRight,
  MapPin,
  Clock,
  Building2,
  Check,
  Phone,
  Mail,
  TrendingUp,
  Users,
  Award,
} from "lucide-react"

const title = "Digital Marketing Agency Bristol | SEO, Ads, Web | Linkedo"
const description =
  "Linkedo is a digital marketing agency for Bristol businesses: SEO, Google Ads, Meta Ads and websites. Open 24/7, no lock-in contracts. Book a free call."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "digital marketing agency Bristol",
    "SEO Bristol",
    "Google Ads Bristol",
    "Meta Ads Bristol",
    "web development Bristol",
    "PPC agency Bristol",
    "Bristol SEO services",
    "South West digital marketing",
    "local SEO Bristol",
    "Linkedo Bristol",
  ],
  alternates: {
    canonical: "https://linkedo.co.uk/bristol",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    url: "https://linkedo.co.uk/bristol",
    siteName: "Linkedo",
    images: [
      {
        url: "https://linkedo.co.uk/og-image.jpg",
        width: 1024,
        height: 1024,
        alt: "Bristol Digital Marketing Agency – Linkedo",
      },
    ],
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://linkedo.co.uk/og-image.jpg"],
  },
}

const bristolServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://linkedo.co.uk/bristol#service",
  "name": "Bristol Digital Marketing Services",
  "serviceType": "Digital Marketing",
  "description": "Digital marketing for Bristol businesses: SEO, Google Ads, Meta Ads, web development and branding, worked remotely with monthly reporting and no lock-in contracts.",
  "url": "https://linkedo.co.uk/bristol",
  "provider": {
    "@id": "https://linkedo.co.uk/#organization"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Bristol"
    },
    {
      "@type": "AdministrativeArea",
      "name": "South West England"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Bristol Digital Marketing Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Website Development",
          "url": "https://linkedo.co.uk/web-development"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "SEO Services",
          "url": "https://linkedo.co.uk/seo"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Google Ads Management",
          "url": "https://linkedo.co.uk/google-ads"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Meta Ads",
          "url": "https://linkedo.co.uk/meta-ads"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Branding & Identity",
          "url": "https://linkedo.co.uk/branding"
        }
      }
    ]
  }
}

const bristolBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://linkedo.co.uk" },
    { "@type": "ListItem", position: 2, name: "Locations", item: "https://linkedo.co.uk/locations" },
    { "@type": "ListItem", position: 3, name: "Bristol", item: "https://linkedo.co.uk/bristol" },
  ],
}

const faqs = [
  { question: "How much do your digital marketing services cost in Bristol?", answer: <>It depends on which services you need and how big the work is. Our <Link href="/pricing" className="text-primary hover:underline">pricing page</Link> shows a starting price for each service; for anything beyond that we'll give you a written quote in GBP after a free call about your Bristol business.</> },
  { question: "Which areas of Bristol do you cover?", answer: <>We serve businesses across the whole of Bristol, including the city centre, Clifton, Temple Quarter, Harbourside, Redcliffe, Southville, Bedminster, Filton, and all surrounding districts.</> },
  { question: "How long does SEO take to show results in Bristol?", answer: <>SEO usually takes months, not weeks. How long depends on how competitive your service is in Bristol, the state of your website today and how much content and technical work it needs. We'll tell you what to expect for your own site after the strategy call.</> },
  { question: "Do you work with small businesses in Bristol?", answer: <>Absolutely. We work with businesses of all sizes, from sole traders and startups to established SMEs across Bristol. Every strategy is scaled and priced to match your budget and growth stage.</> },
  { question: "Do I need to meet you in person or can we work remotely?", answer: <>We work with Bristol businesses remotely. Onboarding, strategy sessions and reporting all happen by phone, email or video call, so you don't need to travel or set aside half a day for a meeting.</> },
  { question: "Can I run SEO and Google Ads at the same time?", answer: <>Yes. <Link href="/google-ads" className="text-primary hover:underline">Google Ads</Link> can bring visits as soon as a campaign is live, while <Link href="/seo" className="text-primary hover:underline">SEO</Link> builds visibility over time, so many businesses run both. If budget is tight, we'll help you decide which to start with.</> },
  { question: "Is your agency GDPR compliant?", answer: <>Yes. We work in line with UK GDPR in how we collect, store and use data for websites and campaign tracking, and we can advise you on good practice for your own site.</> },
  { question: "How do I get started with Linkedo in Bristol?", answer: <>Book a <Link href="/contact" className="text-primary hover:underline">free strategy call</Link> or email info@linkedo.co.uk. We'll talk about your goals, look at your current website and search visibility, and recommend where to start.</> },
  { question: "Do you have an office in Bristol?", answer: <>No. Linkedo works with Bristol businesses remotely, by phone, email and video call. You get the same plan, reports and contact whichever part of Bristol you are in.</> },
  { question: "How should I compare digital marketing agencies in Bristol?", answer: <>Ask each agency the same questions: who will do the work, what happens in the first months, how success is measured and what the contract says. Our guide on <Link href="/blog/choosing-a-digital-marketing-agency-in-bristol" className="text-primary hover:underline">choosing a digital marketing agency in Bristol</Link> lists the questions and the red flags.</> },
  { question: "Do you build online shops for Bristol retailers?", answer: <>Yes. We build <Link href="/web-development" className="text-primary hover:underline">websites</Link>, including online shops. Before you brief anyone, our <Link href="/blog/ecommerce-website-design-checklist-bristol" className="text-primary hover:underline">ecommerce website design checklist for Bristol businesses</Link> covers what a shop needs, from product pages to delivery and returns information.</> },
  { question: "What should I have ready for the strategy call?", answer: <>Your website address, the services or products you most want to sell, the areas of Bristol or the UK you want customers from, and, if you already advertise, access to your Google Ads or Meta account. If you don't have these, we can still talk it through.</> },
  { question: "Should I advertise on Google or on Facebook and Instagram?", answer: <>Google Ads reach people who are already searching for what you offer; <Link href="/meta-ads" className="text-primary hover:underline">Meta Ads</Link> reach people on Facebook and Instagram by area and interest before they search. Our guide to <Link href="/blog/meta-ads-vs-google-ads" className="text-primary hover:underline">Meta Ads vs Google Ads</Link> explains the difference.</> },
  { question: "Are you open outside office hours?", answer: <>Yes. Linkedo is open 24/7. Call +44 7927 969991, email info@linkedo.co.uk or <Link href="/contact" className="text-primary hover:underline">book a free strategy call</Link>.</> },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://linkedo.co.uk/bristol#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much do your digital marketing services cost in Bristol?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on which services you need and how big the work is. Our pricing page shows a starting price for each service; for anything beyond that we'll give you a written quote in GBP after a free call about your Bristol business."
      }
    },
    {
      "@type": "Question",
      "name": "Which areas of Bristol do you cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We serve businesses across the whole of Bristol, including the city centre, Clifton, Temple Quarter, Harbourside, Redcliffe, Southville, Bedminster, Filton, and all surrounding districts."
      }
    },
    {
      "@type": "Question",
      "name": "How long does SEO take to show results in Bristol?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SEO usually takes months, not weeks. How long depends on how competitive your service is in Bristol, the state of your website today and how much content and technical work it needs. We'll tell you what to expect for your own site after the strategy call."
      }
    },
    {
      "@type": "Question",
      "name": "Do you work with small businesses in Bristol?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. We work with businesses of all sizes, from sole traders and startups to established SMEs across Bristol. Every strategy is scaled and priced to match your budget and growth stage."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need to meet you in person or can we work remotely?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We work with Bristol businesses remotely. Onboarding, strategy sessions and reporting all happen by phone, email or video call, so you don't need to travel or set aside half a day for a meeting."
      }
    },
    {
      "@type": "Question",
      "name": "Can I run SEO and Google Ads at the same time?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Google Ads can bring visits as soon as a campaign is live, while SEO builds visibility over time, so many businesses run both. If budget is tight, we'll help you decide which to start with."
      }
    },
    {
      "@type": "Question",
      "name": "Is your agency GDPR compliant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We work in line with UK GDPR in how we collect, store and use data for websites and campaign tracking, and we can advise you on good practice for your own site."
      }
    },
    {
      "@type": "Question",
      "name": "How do I get started with Linkedo in Bristol?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Book a free strategy call or email info@linkedo.co.uk. We'll talk about your goals, look at your current website and search visibility, and recommend where to start."
      }
    },
    {
      "@type": "Question",
      "name": "Do you have an office in Bristol?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Linkedo works with Bristol businesses remotely, by phone, email and video call. You get the same plan, reports and contact whichever part of Bristol you are in."
      }
    },
    {
      "@type": "Question",
      "name": "How should I compare digital marketing agencies in Bristol?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ask each agency the same questions: who will do the work, what happens in the first months, how success is measured and what the contract says. Our guide on choosing a digital marketing agency in Bristol lists the questions and the red flags."
      }
    },
    {
      "@type": "Question",
      "name": "Do you build online shops for Bristol retailers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We build websites, including online shops. Before you brief anyone, our ecommerce website design checklist for Bristol businesses covers what a shop needs, from product pages to delivery and returns information."
      }
    },
    {
      "@type": "Question",
      "name": "What should I have ready for the strategy call?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your website address, the services or products you most want to sell, the areas of Bristol or the UK you want customers from, and, if you already advertise, access to your Google Ads or Meta account. If you don't have these, we can still talk it through."
      }
    },
    {
      "@type": "Question",
      "name": "Should I advertise on Google or on Facebook and Instagram?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Google Ads reach people who are already searching for what you offer; Meta Ads reach people on Facebook and Instagram by area and interest before they search. Our guide to Meta Ads vs Google Ads explains the difference."
      }
    },
    {
      "@type": "Question",
      "name": "Are you open outside office hours?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Linkedo is open 24/7. Call +44 7927 969991, email info@linkedo.co.uk or book a free strategy call."
      }
    }
  ]
}

const trustBadges = [
  "Open 24/7",
  "GDPR Compliant",
  "GBP Billing",
  "Remote Support",
  "No Lock-in Contracts",
]

const stats = [
  { icon: Users, value: "Rolling monthly", label: "No lock-in contracts" },
  { icon: MapPin, value: "Bristol", label: "Focused campaigns — strategies built around the Bristol market" }]

const services = [
  {
    iconName: "Code",
    title: "Website Development in Bristol",
    description: "Custom, conversion-focused websites built for Bristol businesses.",
    href: "/web-development",
  },
  {
    iconName: "Search",
    title: "SEO Services in Bristol",
    description: "Data-driven SEO strategies to rank your Bristol business higher on Google.",
    href: "/seo",
  },
  {
    iconName: "BarChart3",
    title: "Google Ads Management in Bristol",
    description: "Google Ads campaigns set up around what Bristol customers search for.",
    href: "/google-ads",
  },
  {
    iconName: "Megaphone",
    title: "Meta Ads in Bristol",
    description: "Facebook & Instagram ad campaigns built to reach Bristol's local audience.",
    href: "/meta-ads",
  },
  {
    iconName: "Shield",
    title: "Website Security in Bristol",
    description: "Protect your Bristol business website from threats, malware, and downtime.",
    href: "/consulting",
  },
]

const benefits = [
  {
    icon: "🏛",
    title: "Open 24/7",
    text: "Call, email or book a call at a time that suits you.",
  },
  {
    icon: "💷",
    title: "GBP Billing, No Hidden Fees",
    text: "Straightforward pricing in pounds with no surprise charges or currency conversions.",
  },
  {
    icon: "🔒",
    title: "GDPR Compliant by Default",
    text: "Every campaign and website we build meets UK data protection standards.",
  },
  {
    icon: "📍",
    title: "Bristol Market Knowledge",
    text: "We understand Bristol's commercial landscape, from Harbourside to Temple Quarter.",
  },
  {
    icon: "🤝",
    title: "No Lock-in Contracts",
    text: "Rolling arrangements you can review as your business changes.",
  },
  {
    icon: "📊",
    title: "Transparent Monthly Reporting",
    text: "Clear, jargon-free reports showing exactly what your investment is delivering.",
  },
]

const coverageAreas = [
  {
    icon: "🏙",
    name: "City Centre Bristol",
    description: "Bristol City Centre, Broadmead, Cabot Circus, Old Market, St Nicholas Market, Temple Meads.",
  },
  {
    icon: "🌿",
    name: "North Bristol",
    description: "Clifton Down, Redland, Westbury-on-Trym, Henleaze, Horfield, Bishopston, Filton.",
  },
  {
    icon: "🏭",
    name: "East Bristol",
    description: "St George, Easton, Lawrence Hill, Redfield, Barton Hill, Speedwell, Kingswood.",
  },
  {
    icon: "🌳",
    name: "South Bristol",
    description: "Bedminster, Southville, Totterdown, Knowle, Brislington, Hengrove, Whitchurch.",
  },
  {
    icon: "🌊",
    name: "West Bristol & Clifton",
    description: "Clifton, Hotwells, Harbourside, Spike Island, Bower Ashton, Ashton Gate, Long Ashton.",
  },
]

const industries = [
  { icon: "✈️", name: "Technology & Aerospace", description: "Digital growth strategies for Bristol's technology and aerospace businesses." },
  { icon: "💼", name: "Finance & Professional Services", description: "Lead generation and SEO for Bristol's financial and professional services firms." },
  { icon: "🏠", name: "Real Estate & Property", description: "Targeted campaigns to connect Bristol property businesses with qualified buyers and tenants." },
  { icon: "🏥", name: "Healthcare & Clinics", description: "Compliant, trust-building digital marketing for Bristol's healthcare providers and clinics." },
  { icon: "🛒", name: "E-Commerce & Retail", description: "Performance-driven ads and SEO to grow online sales for Bristol retailers." },
  { icon: "🎨", name: "Hospitality & Creative Industries", description: "Brand-building and audience growth for Bristol's vibrant hospitality and creative sector." },
]

const processSteps = [
  {
    icon: "🔍",
    title: "Discovery & Audit",
    description:
      "We start by understanding your Bristol business, your competitors, and your current digital presence. A thorough audit identifies exactly where opportunities and gaps exist.",
  },
  {
    icon: "📋",
    title: "Strategy & Planning",
    description:
      "We build a bespoke digital marketing strategy tailored to your Bristol audience and business objectives. Every channel, budget, and tactic is planned with measurable outcomes in mind.",
  },
  {
    icon: "🚀",
    title: "Execution & Implementation",
    description:
      "Our team gets to work delivering your strategy — from building websites and launching ad campaigns to implementing SEO and securing your digital assets. Everything is executed to the highest standard.",
  },
  {
    icon: "📊",
    title: "Reporting & Optimisation",
    description:
      "You receive clear, jargon-free monthly reports showing exactly what's working and what's improving. We continuously optimise your campaigns based on what the numbers show.",
  },
]


export default function BristolPage() {
  return (
    <div className="min-h-screen bg-background">
      <SchemaMarkup schema={bristolServiceSchema} />
      <SchemaMarkup schema={bristolBreadcrumbSchema} />
      <SchemaMarkup schema={faqSchema} />
      <main className="pt-24">
        {/* Hero */}
        <Section className="pt-12">
          <Breadcrumbs
            items={[{ label: "Locations", href: "/locations" }, { label: "Bristol" }]}
            className="mb-6"
          />
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">🇬🇧</span>
                <span className="text-sm font-medium text-primary uppercase tracking-wider">Bristol, South West England</span>
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
                <span className="text-gradient-primary">Digital Marketing Agency</span> for Bristol Businesses — SEO, Ads &amp; Web Design
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                Helping Bristol businesses get found online and win more enquiries, with clear plans, monthly reports and no lock-in contracts.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/70 border border-border/50 text-xs text-foreground"
                  >
                    <Check className="w-3.5 h-3.5 text-primary" />
                    {badge}
                  </span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <AnimatedButton size="lg">
                    <Phone className="w-4 h-4" />
                    Book a Free Strategy Call
                    <ArrowRight className="w-4 h-4" />
                  </AnimatedButton>
                </Link>
                <Link href="#services">
                  <AnimatedButton variant="secondary" size="lg">
                    View Bristol Services
                  </AnimatedButton>
                </Link>
              </div>
            </div>

            <figure className="m-0">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/50">
                <Image
                  src="/bristol-harbourside-hero.webp"
                  alt="Bristol Harbourside waterfront at dusk with boats moored along the quay, representing the city Linkedo serves"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            </figure>
          </div>
        </Section>

        {/* About + Stats */}
        <Section eyebrow="About Linkedo in Bristol" title="A Digital Marketing Agency Built for Bristol Businesses">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center max-w-5xl mx-auto mb-12">
            <div className="space-y-6 text-muted-foreground">
              <p>
                Linkedo is a digital marketing agency helping Bristol businesses grow online. From Temple
                Quarter to Clifton, we deliver SEO, Google Ads, Meta Ads, Web Development, and Website Security — all
                tailored to the Bristol market.
              </p>
              <p>
                We operate with full transparency, GBP billing, and no lock-in contracts. We work with Bristol businesses remotely, by phone, email and video call, and build every plan around your goals.
              </p>
            </div>

            <figure className="m-0">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/50">
                <Image
                  src="/bristol-web-design-services.webp"
                  alt="Web designer working on a website layout with analytics charts visible on a desktop monitor"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-8 rounded-2xl bg-card/50 border border-border/50 text-center hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Services */}
        <Section
          id="services"
          eyebrow="Bristol Services"
          title="What We Offer Bristol Businesses"
          description="Whether you're a startup in Stokes Croft or an established firm in Redcliffe, Linkedo offers a full suite of digital marketing services designed to help Bristol businesses compete, grow, and win online."
          gradient
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} icon={service.iconName} />
            ))}
          </div>
        </Section>

        {/* Why Choose */}
        <Section eyebrow="Why Choose Us" title="Why Bristol Businesses Work With Linkedo">
          <p className="text-muted-foreground max-w-3xl mb-12">
            Bristol businesses deserve an agency that understands the local market and operates with full transparency. Linkedo works in line with UK GDPR and is built around the needs of growing B2B and B2C businesses across Bristol.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="text-2xl mb-3">{b.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>

          {/* Bristol service-area card */}
          <figure className="max-w-4xl mx-auto m-0 mb-6">
            <div className="relative aspect-[21/9] rounded-2xl overflow-hidden border border-border/50">
              <Image
                src="/bristol-team-strategy-meeting.webp"
                alt="Two colleagues reviewing campaign analytics and strategy documents together at a table"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          </figure>

          <div className="max-w-4xl mx-auto bg-card/50 border border-border/50 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">How We Support Bristol Businesses</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-sm text-muted-foreground">Serving all Bristol districts and surrounding areas</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Time Zone</p>
                  <p className="text-sm text-muted-foreground">GMT / BST — aligned with UK business hours</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">How We Work</p>
                  <p className="text-sm text-muted-foreground">Remote, by phone, email and video call</p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Is Linkedo the Right Fit for Your Bristol Business?">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <p><strong>We're likely to suit you if:</strong></p>
            <ul className="list-disc pl-6 space-y-3">
            <li>you want one agency to handle your website, SEO and ads, or just one of them;</li>
            <li>you'd rather work by phone, email and video call than travel to meetings;</li>
            <li>you want a plan and monthly reports you can read without a glossary;</li>
            <li>you don't want to be tied into a long contract.</li>
            </ul>
            <p><strong>We may not be the right choice if</strong> you want an agency you can visit in a Bristol office, or you need a large in-house team for TV, print or events. If that's you, our guide on <Link href="/blog/choosing-a-digital-marketing-agency-in-bristol" className="text-primary hover:underline">choosing a digital marketing agency in Bristol</Link> will help you find the right partner.</p>
          </div>
        </Section>

        {/* Coverage */}
        <Section
          eyebrow="Our Coverage"
          title="Digital Marketing Services Across Bristol"
          description="Linkedo provides digital marketing services to businesses across the whole of Bristol. Whether you're based in the city centre or the surrounding districts, our team is ready to help your business grow online."
          gradient
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageAreas.map((area) => (
              <div
                key={area.name}
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors group"
              >
                <div className="text-2xl mb-3">{area.icon}</div>
                <div className="flex items-start gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {area.name}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">{area.description}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Industries */}
        <Section
          eyebrow="Our Expertise"
          title="Bristol Industries We Work With"
          description="Bristol is home to a diverse and thriving business community. Linkedo works with companies across Bristol's key industries, delivering tailored digital marketing strategies that speak directly to your target audience."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors group"
              >
                <div className="text-3xl mb-4">{industry.icon}</div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {industry.name}
                </h3>
                <p className="text-sm text-muted-foreground">{industry.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Ready to grow your Bristol business?{" "}
            <Link href="/contact" className="text-primary hover:underline">
              Get in touch with Linkedo today.
            </Link>
          </p>
        </Section>

        {/* Local Insight */}
        <Section gradient>
          <div className="max-w-4xl mx-auto">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Local Insight
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Understanding Bristol&apos;s Business Landscape
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6 text-muted-foreground">
                <p>
                  Bristol's businesses are spread across very different areas, from Temple Quarter, Redcliffe and Harbourside to Clifton. Understanding these commercial zones is
                  essential to building digital strategies that connect with the right local audience.
                </p>
                <p>
                  From the tech startups around Harbourside to the professional firms in Bristol city centre and the
                  independent businesses of Stokes Croft, every Bristol business faces unique digital challenges.
                  We plan campaigns around where your customers are and what they search for.
                </p>
              </div>
              <div>
                <figure className="m-0 mb-4">
                  <div className="relative aspect-[3/2] rounded-xl overflow-hidden border border-border/50">
                    <Image
                      src="/bristol-local-high-street.webp"
                      alt="A charming local high street with independent shopfronts, representing Bristol's neighbourhood businesses"
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "🏛", label: "Temple Quarter", desc: "Bristol's emerging digital & finance hub" },
                    { icon: "🌊", label: "Harbourside", desc: "Tech startups & creative agencies" },
                    { icon: "🏘", label: "Clifton", desc: "Professional services & premium businesses" },
                    { icon: "🎨", label: "Stokes Croft", desc: "Independent retailers & creative businesses" },
                  ].map((district) => (
                    <div key={district.label} className="p-4 rounded-xl bg-card/50 border border-border/50">
                      <div className="text-2xl mb-2">{district.icon}</div>
                      <p className="font-semibold text-foreground text-sm mb-1">{district.label}</p>
                      <p className="text-xs text-muted-foreground">{district.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Process */}
        <Section
          eyebrow="Our Process"
          title="How We Work With Bristol Businesses"
          description="We follow a clear four-step process that ensures every Bristol business we work with gets a strategy built around their goals, their market, and their growth potential."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={step.title} className="relative p-6 rounded-xl bg-card/50 border border-border/50">
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center shadow-lg text-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="text-2xl mb-3 mt-2">{step.icon}</div>
                <h3 className="font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="How Pricing Works">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <p>Every service on our <Link href="/pricing" className="text-primary hover:underline">pricing page</Link> has a starting price, and SEO is billed monthly. What you pay depends on:</p>
            <ul className="list-disc pl-6 space-y-3">
            <li><strong>which services you need</strong> — a website, SEO, Google Ads, Meta Ads, branding or a mix;</li>
            <li><strong>how big the job is</strong> — the number of pages, products, locations or campaigns;</li>
            <li><strong>your ad budget</strong> — the money you spend on Google or Meta ads is set by you.</li>
            </ul>
            <p>After the free strategy call, you get a written quote in GBP before any work starts.</p>
          </div>
        </Section>

        <Section title="Guides for Bristol Businesses">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-3">
            <li><Link href="/blog/choosing-a-digital-marketing-agency-in-bristol" className="text-primary hover:underline">Choosing a digital marketing agency in Bristol: questions to ask first</Link></li>
            <li><Link href="/blog/ecommerce-website-design-checklist-bristol" className="text-primary hover:underline">Ecommerce website design checklist for Bristol businesses</Link></li>
            <li><Link href="/blog/meta-ads-vs-google-ads" className="text-primary hover:underline">Meta Ads vs Google Ads: which is right for you?</Link></li>
            </ul>
          </div>
        </Section>

        {/* FAQs */}
        <Section id="faq" eyebrow="FAQs" title="Frequently Asked Questions About Our Bristol Services">
          <div className="max-w-3xl mx-auto">
            <FAQAccordion items={faqs} forceMount />
          </div>
        </Section>

        {/* CTA */}
        <Section gradient>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Get Started
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Ready to Grow Your Bristol Business?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Book your free strategy call and discuss a tailored plan for your Bristol business with Linkedo. No obligation, no lock-in — just honest advice
                and a clear path to growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <a
                href="tel:+447927969991"
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">Call Us</p>
                  <p className="text-sm text-muted-foreground">+44 7927 969991</p>
                </div>
              </a>
              <a
                href="mailto:info@linkedo.co.uk"
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">Email Us</p>
                  <p className="text-sm text-muted-foreground">info@linkedo.co.uk</p>
                </div>
              </a>
            </div>

            <div className="text-center flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <AnimatedButton size="lg">
                  Book a Free Strategy Call
                  <ArrowRight className="w-4 h-4" />
                </AnimatedButton>
              </Link>
              <a href="mailto:info@linkedo.co.uk">
                <AnimatedButton variant="secondary" size="lg">
                  <Mail className="w-4 h-4" />
                  Email Us
                </AnimatedButton>
              </a>
            </div>
          </div>
        </Section>

        <Section>
          <div className="max-w-4xl mx-auto">
            <RelatedLinks
              title="Our Services in Bristol"
              links={[
                { label: "SEO Services", href: "/seo" },
                { label: "Google Ads / PPC", href: "/google-ads" },
                { label: "Web Development", href: "/web-development" },
              ]}
            />
          </div>
        </Section>
      </main>
    </div>
  )
}
