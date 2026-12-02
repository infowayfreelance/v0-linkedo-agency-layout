import type { Metadata } from "next"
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
  Users,
  TrendingUp,
} from "lucide-react"

const title = "Leicester Digital Marketing Agency | SEO, PPC, Web | Linkedo"
const description =
  "Linkedo helps Leicester businesses with SEO, Google Ads (PPC), Meta Ads and websites. Open 24/7, no lock-in contracts, you own your Google Ads account."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "digital marketing agency Leicester",
    "SEO Leicester",
    "Google Ads Leicester",
    "Meta Ads Leicester",
    "web development Leicester",
    "PPC agency Leicester",
    "Leicester SEO services",
    "Leicestershire digital marketing",
    "local SEO Leicester",
    "Linkedo Leicester",
  ],
  alternates: {
    canonical: "https://linkedo.co.uk/leicester",
  },
  openGraph: {
    title,
    description,
    url: "https://linkedo.co.uk/leicester",
    siteName: "Linkedo",
    images: [
      {
        url: "https://linkedo.co.uk/og-leicester.webp",
        width: 1200,
        height: 630,
        alt: "Leicester Digital Marketing Agency – Linkedo",
      },
    ],
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://linkedo.co.uk/og-leicester.webp"],
  },
}

const leicesterServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://linkedo.co.uk/leicester#service",
  "name": "Leicester Digital Marketing Services",
  "serviceType": "Digital Marketing",
  "description": "Digital marketing for Leicester and Leicestershire businesses: SEO, Google Ads (PPC), Meta Ads and website development, delivered remotely with monthly reporting and no lock-in contracts.",
  "url": "https://linkedo.co.uk/leicester",
  "provider": {
    "@id": "https://linkedo.co.uk/#organization"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Leicester"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Leicestershire"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Leicester Digital Marketing Services",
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
      }
    ]
  }
}

const leicesterBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://linkedo.co.uk" },
    { "@type": "ListItem", position: 2, name: "Locations", item: "https://linkedo.co.uk/locations" },
    { "@type": "ListItem", position: 3, name: "Leicester", item: "https://linkedo.co.uk/leicester" },
  ],
}

const faqs = [
  { question: "How much do your digital marketing services cost for Leicester businesses?", answer: <>Every service on our <Link href="/pricing" className="text-primary hover:underline">pricing page</Link> shows a starting price, and only SEO is billed monthly. After a free call we confirm a written quote in GBP before any work starts. Your Google or Meta ad spend is set by you and is separate from our management fee.</> },
  { question: "Which areas of Leicester do you cover?", answer: <>We serve businesses across the whole of Leicester and Leicestershire, including the City Centre, Belgrave, Narborough Road, Oadby, Wigston, Braunstone, and all surrounding districts.</> },
  { question: "How long does SEO take to show results for a Leicester business?", answer: <>It depends on your website, your competitors and how much work is needed, so we don't promise a timescale. Your monthly report shows what was done and what changed. Our <Link href="/blog/how-to-choose-an-seo-agency-in-leicester" className="text-primary hover:underline">Leicester SEO agency checklist</Link> explains what a realistic plan looks like.</> },
  { question: "Do you work with small businesses in Leicester?", answer: <>Yes. We work with Leicester businesses of all sizes, from sole traders and start-ups to established SMEs across Leicestershire. Many start with one service, such as Google Ads or SEO, and add others later.</> },
  { question: "Do I need to meet you in person or can we work remotely?", answer: <>We work with Leicester clients remotely. Onboarding, strategy sessions and reporting all happen by phone, email and video call, so you don't need to travel anywhere.</> },
  { question: "Can I run SEO and Google Ads at the same time for my Leicester business?", answer: <>Yes. Google Ads can bring enquiries while SEO work builds up, and the search terms report from your ads shows which keywords are worth targeting in your SEO plan.</> },
  { question: "Is Linkedo GDPR compliant?", answer: <>We handle client data, campaign data and website projects in line with UK GDPR. Our <Link href="/privacy" className="text-primary hover:underline">privacy policy</Link> explains how we use and protect personal data.</> },
  { question: "How do I get started with Linkedo in Leicester?", answer: <>Book a free strategy call, email info@linkedo.co.uk or call +44 7927 969991. We'll look at your current website, ads and search visibility and suggest where to start.</> },
  { question: "Do you manage PPC for Leicester businesses?", answer: <>Yes. We plan, build and manage Google Ads campaigns, including Search, Shopping and Performance Max where they fit your goal, with conversion tracking agreed before launch. See <Link href="/google-ads" className="text-primary hover:underline">Google Ads management</Link> for what's included.</> },
  { question: "Who owns my Google Ads account?", answer: <>You do. The account and its data stay with your business, we work with the access you give us, and if you ever move to another agency your history stays with you.</> },
  { question: "What is AEO, and does my Leicester business need it?", answer: <>AEO (answer engine optimisation) means making your pages easy for AI answer tools and search features to understand and quote. It builds on normal SEO rather than replacing it. Our <Link href="/blog/aeo-for-leicester-businesses" className="text-primary hover:underline">AEO guide for Leicester businesses</Link> explains what the work involves and what to ask an agency.</> },
  { question: "Do you have an office in Leicester?", answer: <>No. Linkedo works with Leicester and Leicestershire businesses remotely, by phone, email and video call, so there is no Leicester office to visit.</> },
  { question: "When can I contact Linkedo?", answer: <>Linkedo is open 24/7. Email info@linkedo.co.uk, call +44 7927 969991 or book a free strategy call at a time that suits you.</> },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://linkedo.co.uk/leicester#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much do your digital marketing services cost for Leicester businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every service on our pricing page shows a starting price, and only SEO is billed monthly. After a free call we confirm a written quote in GBP before any work starts. Your Google or Meta ad spend is set by you and is separate from our management fee."
      }
    },
    {
      "@type": "Question",
      "name": "Which areas of Leicester do you cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We serve businesses across the whole of Leicester and Leicestershire, including the City Centre, Belgrave, Narborough Road, Oadby, Wigston, Braunstone, and all surrounding districts."
      }
    },
    {
      "@type": "Question",
      "name": "How long does SEO take to show results for a Leicester business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on your website, your competitors and how much work is needed, so we don't promise a timescale. Your monthly report shows what was done and what changed. Our Leicester SEO agency checklist explains what a realistic plan looks like."
      }
    },
    {
      "@type": "Question",
      "name": "Do you work with small businesses in Leicester?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We work with Leicester businesses of all sizes, from sole traders and start-ups to established SMEs across Leicestershire. Many start with one service, such as Google Ads or SEO, and add others later."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need to meet you in person or can we work remotely?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We work with Leicester clients remotely. Onboarding, strategy sessions and reporting all happen by phone, email and video call, so you don't need to travel anywhere."
      }
    },
    {
      "@type": "Question",
      "name": "Can I run SEO and Google Ads at the same time for my Leicester business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Google Ads can bring enquiries while SEO work builds up, and the search terms report from your ads shows which keywords are worth targeting in your SEO plan."
      }
    },
    {
      "@type": "Question",
      "name": "Is Linkedo GDPR compliant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We handle client data, campaign data and website projects in line with UK GDPR. Our privacy policy explains how we use and protect personal data."
      }
    },
    {
      "@type": "Question",
      "name": "How do I get started with Linkedo in Leicester?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Book a free strategy call, email info@linkedo.co.uk or call +44 7927 969991. We'll look at your current website, ads and search visibility and suggest where to start."
      }
    },
    {
      "@type": "Question",
      "name": "Do you manage PPC for Leicester businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We plan, build and manage Google Ads campaigns, including Search, Shopping and Performance Max where they fit your goal, with conversion tracking agreed before launch. See Google Ads management for what's included."
      }
    },
    {
      "@type": "Question",
      "name": "Who owns my Google Ads account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You do. The account and its data stay with your business, we work with the access you give us, and if you ever move to another agency your history stays with you."
      }
    },
    {
      "@type": "Question",
      "name": "What is AEO, and does my Leicester business need it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "AEO (answer engine optimisation) means making your pages easy for AI answer tools and search features to understand and quote. It builds on normal SEO rather than replacing it. Our AEO guide for Leicester businesses explains what the work involves and what to ask an agency."
      }
    },
    {
      "@type": "Question",
      "name": "Do you have an office in Leicester?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Linkedo works with Leicester and Leicestershire businesses remotely, by phone, email and video call, so there is no Leicester office to visit."
      }
    },
    {
      "@type": "Question",
      "name": "When can I contact Linkedo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Linkedo is open 24/7. Email info@linkedo.co.uk, call +44 7927 969991 or book a free strategy call at a time that suits you."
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
  { icon: Users, value: "Month to month", label: "No long contracts" },
  { icon: MapPin, value: "Leicester", label: "City centre to surrounding Leicestershire districts" }]

const services = [
  {
    iconName: "Code",
    title: "Website Development in Leicester",
    description: "Custom, high-converting websites built for Leicester businesses and service providers.",
    href: "/web-development",
  },
  {
    iconName: "Search",
    title: "SEO Services in Leicester",
    description: "Rank higher on Google and attract more local Leicester customers organically.",
    href: "/seo",
  },
  {
    iconName: "BarChart3",
    title: "Google Ads Management in Leicester",
    description: "Google Ads (PPC) campaigns with conversion tracking, run in an account your business owns.",
    href: "/google-ads",
  },
  {
    iconName: "Megaphone",
    title: "Meta Ads in Leicester",
    description: "Targeted Facebook and Instagram advertising to reach your ideal Leicester audience.",
    href: "/meta-ads",
  },
  {
    iconName: "Shield",
    title: "Website Security in Leicester",
    description: "Protect your Leicester business website from threats, malware, and data breaches.",
    href: "/consulting",
  },
]

const benefits = [
  {
    icon: "🎯",
    title: "Local Market Knowledge",
    text: "We understand Leicester's competitive business landscape, from the City Centre retail scene to the professional services corridor along Granby Street.",
  },
  {
    icon: "📊",
    title: "Transparent Reporting",
    text: "Every campaign includes clear, jargon-free reporting so you always know exactly where your budget is going and what results it's generating.",
  },
  {
    icon: "💷",
    title: "GBP Billing — No Hidden Fees",
    text: "All services are billed in GBP with straightforward pricing, giving Leicester businesses full cost clarity from day one.",
  },
  {
    icon: "🔓",
    title: "No Lock-in Contracts",
    text: "Work month to month and review the plan whenever your business changes.",
  },
  {
    icon: "🏛️",
    title: "Open 24/7",
    text: "Send a question or book a call whenever it suits your working day.",
  },
  {
    icon: "📞",
    title: "Direct Contact",
    text: "You speak to the people doing the work, by phone, email or video call.",
  },
]

const coverageAreas = [
  {
    icon: "🏙️",
    name: "City Centre",
    areas: ["Leicester City Centre", "Highcross", "Haymarket", "Jewry Wall", "Granby Street", "Cathedral Quarter", "St Martin's", "Gallowtree Gate"],
  },
  {
    icon: "🔵",
    name: "North Leicester",
    areas: ["Belgrave", "Rushey Mead", "Thurmaston", "Birstall", "Beaumont Leys", "Hamilton", "Syston", "Cropston"],
  },
  {
    icon: "🟢",
    name: "East Leicester",
    areas: ["Evington", "Spinney Hills", "Humberstone", "Thurnby", "Scraptoft", "Bushby", "Oadby", "Stoughton"],
  },
  {
    icon: "🔴",
    name: "South Leicester",
    areas: ["Knighton", "Stoneygate", "Clarendon Park", "Wigston", "Glen Parva", "Blaby", "South Wigston", "Aylestone"],
  },
  {
    icon: "🟡",
    name: "West Leicester & Braunstone",
    areas: ["Braunstone", "Narborough Road", "Fosse Park", "Glenfield", "Kirby Muxloe", "Braunstone Town", "Western Park", "New Parks"],
  },
]

const industries = [
  { icon: "🧵", name: "Textile & Fashion", description: "Helping Leicester's textile and fashion businesses grow their digital presence." },
  { icon: "💼", name: "Finance & Professional Services", description: "Generating high-quality leads for Leicester accountants, consultants, and financial advisers." },
  { icon: "🏠", name: "Real Estate & Property", description: "Driving enquiries and visibility for Leicester estate agents and property developers." },
  { icon: "🏥", name: "Healthcare & Clinics", description: "Connecting Leicester clinics, dentists, and healthcare providers with local patients." },
  { icon: "🛒", name: "E-Commerce & Retail", description: "Scaling online sales for retailers in Leicester through SEO, Ads, and conversion optimisation." },
  { icon: "🍽️", name: "Hospitality & Food & Beverage", description: "Increasing bookings and footfall for Leicester restaurants, cafés, and hospitality businesses." },
]

const businessDistricts = [
  { icon: "🏛️", name: "City Centre", desc: "Retail & professional services" },
  { icon: "🛍️", name: "Highcross", desc: "Shopping & consumer brands" },
  { icon: "🛣️", name: "Narborough Road", desc: "Independent retail & food" },
  { icon: "🌟", name: "Golden Mile", desc: "Belgrave's renowned trade hub" },
  { icon: "🏺", name: "Jewry Wall", desc: "Heritage & cultural quarter" },
]

const processSteps = [
  {
    title: "Discovery & Audit",
    description:
      "We analyse your Leicester business, website, competitors, and current digital performance to identify your biggest growth opportunities.",
  },
  {
    title: "Strategy & Planning",
    description:
      "We build a bespoke, data-driven digital marketing strategy tailored to your Leicester market, audience, and business goals.",
  },
  {
    title: "Execution & Implementation",
    description:
      "We carry out the agreed work — from website builds and SEO to paid ad campaigns across Leicester.",
  },
  {
    title: "Reporting & Optimisation",
    description:
      "You receive clear monthly reports with continuous refinements to keep your Leicester campaigns improving and delivering results.",
  },
]


export default function LeicesterPage() {
  return (
    <div className="min-h-screen bg-background">
      <SchemaMarkup schema={leicesterServiceSchema} />
      <SchemaMarkup schema={leicesterBreadcrumbSchema} />
      <SchemaMarkup schema={faqSchema} />
      <main className="pt-24">
        {/* Hero */}
        <Section className="pt-12">
          <Breadcrumbs
            items={[{ label: "Locations", href: "/locations" }, { label: "Leicester" }]}
            className="mb-6"
          />
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">🇬🇧</span>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Leicester, Leicestershire</span>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
              <span className="text-gradient-primary">Leicester</span> Digital Marketing Agency — Grow Your Business Online
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Helping Leicester businesses win more clients through SEO, paid ads, and high-converting websites.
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
                  View Leicester Services
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </Section>

        {/* About + Stats */}
        <Section eyebrow="About Linkedo in Leicester" title="A Digital Marketing Agency for Leicester Businesses">
          <div className="max-w-4xl mx-auto text-muted-foreground mb-12 text-center">
            <p>
              Linkedo is a digital marketing agency helping Leicester businesses get found online and turn more searches into enquiries. We work with B2B companies and service providers
              across Leicester and the wider Leicestershire area.
            </p>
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
          eyebrow="Leicester Services"
          title="What We Offer Leicester Businesses"
          description="We provide a full suite of digital marketing services designed specifically for Leicester businesses looking to grow online. Every service is tailored to your industry, audience, and local competition."
          gradient
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} icon={service.iconName} />
            ))}
          </div>
        </Section>

        {/* Why Choose */}
        <Section eyebrow="Why Choose Us" title="What Leicester Clients Get From Linkedo">
          <p className="text-muted-foreground max-w-3xl mb-12 mx-auto text-center">
            Leicester businesses deserve a digital marketing partner that understands the local market and is open about the work it does. Linkedo works in line with UK GDPR and doesn't tie you into long contracts.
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

          {/* Leicester service-area card */}
          <div className="max-w-4xl mx-auto bg-card/50 border border-border/50 rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6 text-center">How We Support Leicester Businesses</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Service Area</p>
                  <p className="text-sm text-muted-foreground">Serving Leicester &amp; Leicestershire</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Time Zone</p>
                  <p className="text-sm text-muted-foreground">GMT / BST — UK Business Hours</p>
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

        <Section title="Google Ads (PPC) for Leicester Businesses: How We Run It">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <p>Paid search is often the quickest way for a Leicester business to appear for the searches that matter. Here is how we handle it:</p>
            <ul className="list-disc pl-6 space-y-3">
            <li><strong>Audit first.</strong> We review your existing account, or plan a new one, before any budget is spent: tracking, keywords, structure and wasted spend.</li>
            <li><strong>Tracking agreed before launch.</strong> We agree which actions count as real enquiries, calls or sales, so reports don't count a page view as a lead.</li>
            <li><strong>Targeted to where you work.</strong> Campaigns are set to Leicester and the Leicestershire towns you actually serve, and to the hours you can take enquiries.</li>
            <li><strong>Your account, your data.</strong> Your business owns the Google Ads account; if you ever move agency, the history stays with you.</li>
            <li><strong>Your budget, our fee.</strong> Your ad spend with Google is set by you and is separate from our management fee, which is listed on our <Link href="/pricing" className="text-primary hover:underline">pricing page</Link>.</li>
            </ul>
            <p>More detail is on our <Link href="/google-ads" className="text-primary hover:underline">Google Ads management</Link> page.</p>
          </div>
        </Section>

        {/* Coverage */}
        <Section
          eyebrow="Our Coverage"
          title="Digital Marketing Services Across Leicester"
          description="We provide digital marketing services to businesses across all areas of Leicester and the wider Leicestershire region. Whether you're based in the city centre or the surrounding districts, Linkedo is here to help you grow online."
          gradient
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageAreas.map((area) => (
              <div
                key={area.name}
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors group"
              >
                <div className="text-2xl mb-3">{area.icon}</div>
                <div className="flex items-start gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {area.name}
                  </h3>
                </div>
                <ul className="space-y-1">
                  {area.areas.map((a) => (
                    <li key={a} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Industries */}
        <Section
          eyebrow="Our Expertise"
          title="Leicester Industries We Work With"
          description="Leicester's business mix runs from its historic textile trade to a growing professional services sector. We deliver tailored digital marketing strategies that speak directly to your industry and local audience."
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
            Not sure which category your business falls into?{" "}
            <Link href="/contact" className="text-primary hover:underline">
              Contact our team
            </Link>{" "}
            — we&apos;ll create a strategy built around your specific industry and goals.
          </p>
        </Section>

        {/* Local Insight */}
        <Section
          eyebrow="Local Insight"
          title="We Know Leicester's Business Landscape Inside Out"
          description="Leicester's commercial areas are very different from each other, from the City Centre, Highcross and Haymarket to Narborough Road, the Golden Mile and Jewry Wall. Each area has its own audience, competition, and search behaviour — and we build hyper-local digital strategies that reflect that. Whether you're a city centre professional service or a Belgrave Road retailer, Linkedo helps you get found by the right people."
          gradient
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {businessDistricts.map((d) => (
              <div
                key={d.name}
                className="p-5 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="text-2xl mb-2">{d.icon}</div>
                <p className="font-semibold text-foreground text-sm mb-1">{d.name}</p>
                <p className="text-xs text-muted-foreground">{d.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Being Found in AI Answers as Well as Google">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <p>More people now ask AI tools and search features for recommendations before they click a website. Answer engine optimisation (AEO) builds on SEO: clear answers to the questions your customers ask, consistent business details across the web, and pages that search engines and AI tools can read easily. We include this in our <Link href="/seo" className="text-primary hover:underline">SEO work</Link> rather than selling it as a separate product, and we don't promise placements in AI answers, because nobody controls them. Our <Link href="/blog/aeo-for-leicester-businesses" className="text-primary hover:underline">AEO guide for Leicester businesses</Link> explains what the work involves and what to ask any agency that offers it.</p>
          </div>
        </Section>

        {/* Process */}
        <Section
          eyebrow="Our Process"
          title="How We Work With Leicester Businesses"
          description="We follow a clear, structured process to ensure every Leicester client receives a plan built around their market, their customers and their goals."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={step.title} className="relative p-6 rounded-xl bg-card/50 border border-border/50">
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center shadow-lg text-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="font-semibold text-foreground mb-3 mt-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Leicester Guides From Linkedo">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-3">
            <li><Link href="/blog/how-to-choose-an-seo-agency-in-leicester" className="text-primary hover:underline">How to choose an SEO agency in Leicester: a 2026 checklist</Link></li>
            <li><Link href="/blog/aeo-for-leicester-businesses" className="text-primary hover:underline">What AEO is and how to choose an AEO agency in Leicester</Link></li>
            <li><Link href="/blog/meta-ads-vs-google-ads" className="text-primary hover:underline">Meta Ads vs Google Ads: which is right for you?</Link></li>
            </ul>
          </div>
        </Section>

        {/* FAQs */}
        <Section id="faq" eyebrow="FAQs" title="Frequently Asked Questions About Our Leicester Services">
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
                Ready to Grow Your Leicester Business?
              </h2>
              <div className="space-y-4 text-muted-foreground max-w-2xl mx-auto">
                <p>
                  Weighing up SEO, Google Ads or a new website for your Leicester business? Start with a free strategy call and we'll tell you honestly where we'd begin.
                </p>
                <p>
                  Linkedo will build a digital marketing plan tailored specifically to your
                  Leicester business, audience, and goals. Let&apos;s start with a free, no-obligation strategy call.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Link
                href="/contact"
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">Book a Strategy Call</p>
                  <p className="text-sm text-muted-foreground">Free, no obligation</p>
                </div>
              </Link>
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
              <a
                href="tel:+447927969991"
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">Call Us</p>
                  <p className="text-sm text-muted-foreground">+44 7927 969991</p>
                </div>
              </a>
            </div>

            <div className="text-center">
              <Link href="/contact">
                <AnimatedButton size="lg">
                  Book a Free Strategy Call
                  <ArrowRight className="w-4 h-4" />
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </Section>

        <Section>
          <div className="max-w-4xl mx-auto">
            <RelatedLinks
              title="Our Services in Leicester"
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
