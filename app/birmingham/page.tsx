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

const title = "Digital Marketing Agency Birmingham, West Midlands | Linkedo"
const description =
  "Linkedo is a digital marketing agency for Birmingham and West Midlands businesses: SEO, Google Ads, Meta Ads and websites. Open 24/7, no lock-in contracts."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "digital marketing agency Birmingham",
    "SEO Birmingham",
    "Google Ads Birmingham",
    "Meta Ads Birmingham",
    "web development Birmingham",
    "PPC agency Birmingham",
    "social media marketing Birmingham",
    "local SEO Birmingham",
    "B2B marketing Birmingham",
    "Linkedo Birmingham",
  ],
  alternates: {
    canonical: "https://linkedo.co.uk/birmingham",
  },
  openGraph: {
    title,
    description,
    url: "https://linkedo.co.uk/birmingham",
    siteName: "Linkedo",
    images: [
      {
        url: "https://linkedo.co.uk/og-birmingham.webp",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency in Birmingham – Linkedo",
      },
    ],
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://linkedo.co.uk/og-birmingham.webp"],
  },
}

const birminghamServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://linkedo.co.uk/birmingham#service",
  "name": "Birmingham Digital Marketing Services",
  "serviceType": "Digital Marketing",
  "description": "Digital marketing for Birmingham and West Midlands businesses: SEO, Google Ads, Meta Ads, web development and branding, on rolling monthly agreements with monthly reporting.",
  "url": "https://linkedo.co.uk/birmingham",
  "provider": {
    "@id": "https://linkedo.co.uk/#organization"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Birmingham"
    },
    {
      "@type": "AdministrativeArea",
      "name": "West Midlands"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Birmingham Digital Marketing Services",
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

const birminghamBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://linkedo.co.uk" },
    { "@type": "ListItem", position: 2, name: "Locations", item: "https://linkedo.co.uk/locations" },
    { "@type": "ListItem", position: 3, name: "Birmingham", item: "https://linkedo.co.uk/birmingham" },
  ],
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://linkedo.co.uk/birmingham#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do you have an office in Birmingham?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Linkedo works with Birmingham and West Midlands businesses remotely, by phone, email and video call, with one point of contact and monthly reporting. We're open 24/7 for enquiries."
      }
    },
    {
      "@type": "Question",
      "name": "How long before I see results from SEO in Birmingham?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SEO usually takes months rather than weeks. How long depends on how competitive your services are in Birmingham, how strong your website is today and how much content and technical work is needed. We'll explain what to expect for your site after the strategy call. If you're comparing agencies, read our guide on how to choose an SEO agency in Birmingham."
      }
    },
    {
      "@type": "Question",
      "name": "Can you run Google Ads for a Birmingham business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We manage Google Ads campaigns for businesses across Birmingham, targeting local searches such as 'near me' queries, specific Birmingham districts and broader West Midlands audiences, depending on your goals."
      }
    },
    {
      "@type": "Question",
      "name": "What industries do you serve in Birmingham?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We work with businesses across manufacturing, professional services, finance, real estate, healthcare, e-commerce and hospitality — sectors well represented across the Birmingham and West Midlands economy."
      }
    },
    {
      "@type": "Question",
      "name": "Are there lock-in contracts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. We do not believe in long lock-in contracts. Our retained services run on rolling monthly agreements, giving Birmingham clients the flexibility to scale up, pause, or stop as their business needs change."
      }
    },
    {
      "@type": "Question",
      "name": "How much does digital marketing cost for a Birmingham business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pricing depends on the scope of services and the size of your campaigns. We offer transparent pricing and work with businesses of all sizes, from independent traders to established Birmingham companies. See our pricing or contact us for a tailored quote."
      }
    },
    {
      "@type": "Question",
      "name": "Do you build websites for Birmingham businesses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We design and develop websites for Birmingham businesses across all sectors, built for speed, mobile use and enquiries, and set up for local search from the start."
      }
    },
    {
      "@type": "Question",
      "name": "Is Linkedo GDPR compliant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We work in line with UK GDPR. Our processes for data collection, storage and campaign tracking are compliant, and we can advise Birmingham clients on good practice for their own sites."
      }
    },
    {
      "@type": "Question",
      "name": "Do you work with businesses outside Birmingham city centre?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We work with businesses across Birmingham and the wider West Midlands, including Sutton Coldfield, Erdington, Perry Barr, Edgbaston, Moseley, Kings Heath, Solihull, Smethwick, West Bromwich and Oldbury. Campaigns can target one district, the whole city or the wider region."
      }
    },
    {
      "@type": "Question",
      "name": "Should I start with SEO or Google Ads?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on how quickly you need enquiries, your budget and how much competition you face. Google Ads can bring traffic as soon as campaigns go live, while SEO builds visibility over time. Our guide on PPC or SEO first for Birmingham businesses explains how to decide."
      }
    },
    {
      "@type": "Question",
      "name": "Do you manage social media advertising in Birmingham?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We run Meta Ads on Facebook and Instagram for Birmingham businesses. If you're comparing social media agencies, our guide on choosing a social media agency in Birmingham lists what to ask."
      }
    },
    {
      "@type": "Question",
      "name": "What happens on the free strategy call?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We talk through your business, your customers and your goals, look at your current website, search visibility and any ad accounts you share with us, and outline the options we'd recommend. There's no obligation to go ahead."
      }
    },
    {
      "@type": "Question",
      "name": "How do you report on results?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You get a monthly report showing what we did and how your campaigns performed against the goals agreed at the start, such as enquiries, traffic or cost per lead, with what we plan to change next."
      }
    },
    {
      "@type": "Question",
      "name": "When can I contact Linkedo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Linkedo is open 24/7. Call +44 7927 969991, email info@linkedo.co.uk or book a free strategy call."
      }
    }
  ]
}

const services = [
  {
    iconName: "Code",
    title: "Website Development",
    description: "Custom, high-performance websites built to convert Birmingham visitors into leads and customers.",
    href: "/web-development",
  },
  {
    iconName: "Search",
    title: "SEO Services",
    description: "Local and national SEO strategies helping Birmingham businesses rank higher and attract qualified traffic.",
    href: "/seo",
  },
  {
    iconName: "BarChart3",
    title: "Google Ads Management",
    description: "PPC campaigns targeting Birmingham and West Midlands audiences set up around the searches your customers make.",
    href: "/google-ads",
  },
  {
    iconName: "Megaphone",
    title: "Meta Ads",
    description: "Facebook and Instagram advertising for Birmingham brands looking to grow awareness and drive conversions.",
    href: "/meta-ads",
  },
  {
    iconName: "Palette",
    title: "Branding & Identity",
    description: "Compelling brand identities that help Birmingham businesses stand out in competitive markets.",
    href: "/branding",
  },
  {
    iconName: "Shield",
    title: "Website Security",
    description: "Security audits, SSL configuration, and malware protection for Birmingham business websites.",
    href: "/consulting",
  },
]

const stats = [
  { icon: Users, value: "24/7", label: "support, 7 days a week" },
  { icon: TrendingUp, value: "Local", label: "Birmingham & West Midlands focus" }]

const trustBadges = [
  "Open 24/7",
  "GDPR Compliant",
  "No Lock-In Contracts",
  "Transparent Pricing",
  "Dedicated Account Manager",
  "Monthly Reporting",
]

const coverageAreas = [
  {
    name: "Birmingham City Centre",
    description: "Colmore Business District, Brindleyplace, Broad Street — targeting Birmingham's commercial core.",
  },
  {
    name: "North Birmingham",
    description: "Erdington, Sutton Coldfield, Perry Barr — digital growth for established North Birmingham businesses.",
  },
  {
    name: "East Birmingham",
    description: "Digbeth, Bordesley Green, Sparkbrook — supporting the creative and manufacturing hubs of East Birmingham.",
  },
  {
    name: "South Birmingham",
    description: "Edgbaston, Moseley, Kings Heath, Solihull — premium digital services for South Birmingham professionals.",
  },
  {
    name: "West Birmingham & Sandwell",
    description: "Smethwick, West Bromwich, Oldbury — digital marketing for West Midlands manufacturing and trade businesses.",
  },
]

const industries = [
  { icon: "🏭", name: "Manufacturing", description: "Digital strategies for West Midlands manufacturers seeking B2B leads." },
  { icon: "💼", name: "Finance & Professional Services", description: "SEO and PPC for Birmingham accountants, solicitors, and consultants." },
  { icon: "🏠", name: "Real Estate", description: "Lead generation campaigns for Birmingham estate agents and property developers." },
  { icon: "🏥", name: "Healthcare", description: "Local SEO and Google Ads for Birmingham clinics, dentists, and healthcare providers." },
  { icon: "🛒", name: "E-Commerce", description: "Performance marketing for online retailers across the West Midlands." },
  { icon: "🍽️", name: "Hospitality", description: "Social media and search marketing for Birmingham restaurants, hotels, and venues." },
]


const processSteps = [
  {
    title: "Discovery Call",
    description: "We learn about your Birmingham business, your goals, your customers, and the competitive landscape you operate in.",
  },
  {
    title: "Strategy & Proposal",
    description: "We build a tailored digital marketing strategy with clear objectives and priorities for your business.",
  },
  {
    title: "Implementation",
    description: "Our team executes the agreed strategy — from technical SEO and campaign setup to website development and ad creative.",
  },
  {
    title: "Reporting & Optimisation",
    description: "You receive clear monthly reports. We continuously test and refine campaigns against the agreed goals.",
  },
]

const faqs = [
  { question: "Do you have an office in Birmingham?", answer: <>No. Linkedo works with Birmingham and West Midlands businesses remotely, by phone, email and video call, with one point of contact and monthly reporting. We're open 24/7 for enquiries.</> },
  { question: "How long before I see results from SEO in Birmingham?", answer: <>SEO usually takes months rather than weeks. How long depends on how competitive your services are in Birmingham, how strong your website is today and how much content and technical work is needed. We'll explain what to expect for your site after the strategy call. If you're comparing agencies, read our guide on <Link href="/blog/how-to-choose-an-seo-agency-in-birmingham" className="text-primary hover:underline">how to choose an SEO agency in Birmingham</Link>.</> },
  { question: "Can you run Google Ads for a Birmingham business?", answer: <>Yes. We manage <Link href="/google-ads" className="text-primary hover:underline">Google Ads</Link> campaigns for businesses across Birmingham, targeting local searches such as 'near me' queries, specific Birmingham districts and broader West Midlands audiences, depending on your goals.</> },
  { question: "What industries do you serve in Birmingham?", answer: <>We work with businesses across manufacturing, professional services, finance, real estate, healthcare, e-commerce and hospitality — sectors well represented across the Birmingham and West Midlands economy.</> },
  { question: "Are there lock-in contracts?", answer: <>No. We do not believe in long lock-in contracts. Our retained services run on rolling monthly agreements, giving Birmingham clients the flexibility to scale up, pause, or stop as their business needs change.</> },
  { question: "How much does digital marketing cost for a Birmingham business?", answer: <>Pricing depends on the scope of services and the size of your campaigns. We offer transparent pricing and work with businesses of all sizes, from independent traders to established Birmingham companies. See <Link href="/pricing" className="text-primary hover:underline">our pricing</Link> or contact us for a tailored quote.</> },
  { question: "Do you build websites for Birmingham businesses?", answer: <>Yes. We design and develop <Link href="/web-development" className="text-primary hover:underline">websites</Link> for Birmingham businesses across all sectors, built for speed, mobile use and enquiries, and set up for local search from the start.</> },
  { question: "Is Linkedo GDPR compliant?", answer: <>Yes. We work in line with UK GDPR. Our processes for data collection, storage and campaign tracking are compliant, and we can advise Birmingham clients on good practice for their own sites.</> },
  { question: "Do you work with businesses outside Birmingham city centre?", answer: <>Yes. We work with businesses across Birmingham and the wider West Midlands, including Sutton Coldfield, Erdington, Perry Barr, Edgbaston, Moseley, Kings Heath, Solihull, Smethwick, West Bromwich and Oldbury. Campaigns can target one district, the whole city or the wider region.</> },
  { question: "Should I start with SEO or Google Ads?", answer: <>It depends on how quickly you need enquiries, your budget and how much competition you face. Google Ads can bring traffic as soon as campaigns go live, while SEO builds visibility over time. Our guide on <Link href="/blog/ppc-or-seo-first-birmingham" className="text-primary hover:underline">PPC or SEO first for Birmingham businesses</Link> explains how to decide.</> },
  { question: "Do you manage social media advertising in Birmingham?", answer: <>Yes. We run <Link href="/meta-ads" className="text-primary hover:underline">Meta Ads</Link> on Facebook and Instagram for Birmingham businesses. If you're comparing social media agencies, our guide on <Link href="/blog/social-media-agency-birmingham-guide" className="text-primary hover:underline">choosing a social media agency in Birmingham</Link> lists what to ask.</> },
  { question: "What happens on the free strategy call?", answer: <>We talk through your business, your customers and your goals, look at your current website, search visibility and any ad accounts you share with us, and outline the options we'd recommend. There's no obligation to go ahead.</> },
  { question: "How do you report on results?", answer: <>You get a monthly report showing what we did and how your campaigns performed against the goals agreed at the start, such as enquiries, traffic or cost per lead, with what we plan to change next.</> },
  { question: "When can I contact Linkedo?", answer: <>Linkedo is open 24/7. Call +44 7927 969991, email info@linkedo.co.uk or <Link href="/contact" className="text-primary hover:underline">book a free strategy call</Link>.</> },
]

const ukBenefits = [
  "Working remotely with businesses across Birmingham, the West Midlands and the UK",
  "Deep understanding of UK business culture and buyer behaviour",
  "GDPR-compliant processes and data handling throughout",
  "GBP billing with no currency conversion fees",
  "24/7 availability for enquiries and support",
  "No lock-in contracts — rolling monthly agreements",
]

export default function BirminghamPage() {
  return (
    <div className="min-h-screen bg-background">
      <SchemaMarkup schema={birminghamServiceSchema} />
      <SchemaMarkup schema={birminghamBreadcrumbSchema} />
      <SchemaMarkup schema={faqSchema} />
      <main className="pt-24">
        {/* Hero */}
        <Section className="pt-12">
          <Breadcrumbs
            items={[{ label: "Locations", href: "/locations" }, { label: "Birmingham" }]}
            className="mb-6"
          />
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">🇬🇧</span>
                <span className="text-sm font-medium text-primary uppercase tracking-wider">West Midlands, United Kingdom</span>
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6">
                Birmingham &amp; West Midlands <span className="text-gradient-primary">Digital Marketing Agency</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-4 max-w-3xl">
                Looking for a Birmingham digital marketing company? Linkedo is a digital marketing agency helping Birmingham and West Midlands businesses win more enquiries through SEO, Google Ads, Meta Ads and web development.
              </p>
              <p className="text-base text-muted-foreground mb-8 max-w-3xl">
                We work with businesses across the West Midlands — from the Colmore Business District and Brindleyplace
                to Jewellery Quarter, Digbeth, and Edgbaston — with clear monthly reporting and no lock-in contracts.
              </p>
              {/* Trust badges */}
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
                    Book a Free Strategy Call
                    <ArrowRight className="w-4 h-4" />
                  </AnimatedButton>
                </Link>
                <Link href="#services">
                  <AnimatedButton variant="secondary" size="lg">
                    View Birmingham Services
                  </AnimatedButton>
                </Link>
              </div>
            </div>

            <figure className="m-0">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/50">
                <Image
                  src="/birmingham-canal-cityscape-hero.webp"
                  alt="Birmingham canal waterfront and city skyline at dusk, representing the West Midlands business district Linkedo serves"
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

        {/* Stats */}
        <Section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-8 rounded-2xl bg-card/50 border border-border/50 text-center hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Services */}
        <Section
          id="services"
          eyebrow="Birmingham Services"
          title="Digital Marketing Services for Birmingham Businesses"
          description="Full-service digital marketing tailored to the Birmingham and West Midlands market. Everything your business needs to grow online."
          gradient
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} icon={service.iconName} />
            ))}
          </div>
        </Section>

        {/* Why UK-based */}
        <Section>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Why Choose Linkedo
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Why Birmingham &amp; West Midlands Businesses Choose Linkedo
              </h2>
              <p className="text-muted-foreground mb-8">
                We work with Birmingham clients remotely, with one point of contact, a clear plan and monthly reports. No overseas handoffs and no timezone friction.
              </p>
              <ul className="space-y-4">
                {ukBenefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <figure className="m-0 mb-6">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/50">
                  <Image
                    src="/birmingham-web-design-services.webp"
                    alt="Web designer building a responsive website layout on desktop with a mobile preview alongside"
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </figure>

              <div className="bg-card/50 border border-border/50 rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-foreground mb-6">Our Birmingham Service Area</h3>
                <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Service Area</p>
                    <p className="text-sm text-muted-foreground">Birmingham & West Midlands, United Kingdom</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Working Hours</p>
                    <p className="text-sm text-muted-foreground">24 hours a day, 7 days a week</p>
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
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Compliance</p>
                    <p className="text-sm text-muted-foreground">Fully GDPR Compliant</p>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section title="How to Choose a Digital Marketing Agency in Birmingham">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <p>Whoever you speak to, ask the same questions:</p>
            <ul className="list-disc pl-6 space-y-3">
            <li><strong>Who will work on my account?</strong> You should know who your contact is and who does the work.</li>
            <li><strong>What will you do in the first months?</strong> Ask for a plan with priorities, not a list of everything.</li>
            <li><strong>How will you measure success?</strong> Agree goals that matter to your business, such as enquiries, sales or cost per lead.</li>
            <li><strong>What's the contract?</strong> Check the notice period and who owns the website, ad accounts and data if you leave.</li>
            <li><strong>Can I see the reports?</strong> Ask what a monthly report looks like before you sign.</li>
            </ul>
            <p>Linkedo works on rolling monthly agreements, with one point of contact and monthly reports. For SEO specifically, read our guide on <Link href="/blog/how-to-choose-an-seo-agency-in-birmingham" className="text-primary hover:underline">how to choose an SEO agency in Birmingham</Link>.</p>
          </div>
        </Section>

        {/* Coverage Areas */}
        <Section
          eyebrow="Coverage"
          title="Areas We Serve Across Birmingham"
          description="We work with businesses across every part of Birmingham and the wider West Midlands."
          gradient
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverageAreas.map((area) => (
              <div
                key={area.name}
                className="p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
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
          eyebrow="Industries"
          title="Sectors We Serve in Birmingham"
          description="We bring sector-specific knowledge and digital strategies to businesses across Birmingham's key industries."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
        </Section>

        {/* Local Insight */}
        <Section gradient>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Local Insight
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Why Birmingham Businesses Are Investing in Digital Marketing in 2026
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  Birmingham is one of the UK's biggest business centres. The Colmore Business District is home to many financial and professional services firms, Brindleyplace mixes offices, bars and restaurants by the canals, and Digbeth is known for its creative and tech businesses. For all of them, being found online by the right customers matters.
                </p>
                <p>
                  Businesses in the Jewellery Quarter, Edgbaston, and across the wider West Midlands are increasingly
                  investing in SEO, Google Ads, and social media advertising to compete for the attention of both local
                  and national buyers.
                </p>
                <p>
                  Linkedo works with Birmingham businesses to build digital marketing strategies that reflect the
                  realities of the local market — from hyper-local SEO targeting specific districts to broader
                  West Midlands and national campaigns for businesses ready to scale beyond Birmingham.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <figure className="m-0">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/50">
                  <Image
                    src="/birmingham-team-reviewing-analytics.webp"
                    alt="Marketing professionals reviewing campaign analytics and performance charts at a table"
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </figure>
              <div className="p-6 rounded-xl bg-card/50 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🏙️ Colmore Business District</h3>
                <p className="text-sm text-muted-foreground">
                  Birmingham&apos;s premier financial and professional services hub. We help firms here compete for
                  high-value B2B search traffic across the Midlands and nationally.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card/50 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🌊 Brindleyplace</h3>
                <p className="text-sm text-muted-foreground">
                  Birmingham&apos;s mixed-use waterfront quarter. We deliver brand-building and lead generation campaigns
                  for the diverse mix of businesses here.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card/50 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">💎 Jewellery Quarter</h3>
                <p className="text-sm text-muted-foreground">
                  A unique blend of heritage manufacturing and modern creative businesses. We help e-commerce and
                  specialist retailers here grow online sales through targeted digital campaigns.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card/50 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎨 Digbeth</h3>
                <p className="text-sm text-muted-foreground">
                  Birmingham&apos;s creative and tech district. We support startups, agencies, and creative businesses
                  here with digital strategies built for growth and visibility.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Process */}
        <Section
          eyebrow="Our Process"
          title="How We Work With Birmingham Businesses"
          description="A clear, structured approach to planning and managing your marketing."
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

        <Section title="SEO, Google Ads or Social: Where to Start">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-3">
            <li><strong><Link href="/seo" className="text-primary hover:underline">SEO</Link></strong> builds visibility in Google over time, for searches such as your service plus "Birmingham" or a district name.</li>
            <li><strong><Link href="/google-ads" className="text-primary hover:underline">Google Ads</Link></strong> puts you in front of people searching now, and you control the budget day by day.</li>
            <li><strong><Link href="/meta-ads" className="text-primary hover:underline">Meta Ads</Link></strong> reach people on Facebook and Instagram by area and interest, before they search.</li>
            <li><strong>A <Link href="/web-development" className="text-primary hover:underline">website</Link> that turns visits into enquiries</strong> makes every channel work harder.</li>
            </ul>
            <p>Not sure which comes first? Read <Link href="/blog/ppc-or-seo-first-birmingham" className="text-primary hover:underline">PPC or SEO first? A guide for Birmingham businesses</Link>, or bring the question to your free strategy call.</p>
          </div>
        </Section>

        <Section title="Guides for Birmingham & West Midlands Businesses">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-3">
            <li><Link href="/blog/how-to-choose-an-seo-agency-in-birmingham" className="text-primary hover:underline">How to choose an SEO agency in Birmingham</Link></li>
            <li><Link href="/blog/ppc-or-seo-first-birmingham" className="text-primary hover:underline">PPC or SEO first? A guide for Birmingham businesses</Link></li>
            <li><Link href="/blog/social-media-agency-birmingham-guide" className="text-primary hover:underline">Social media agency Birmingham: how to choose</Link></li>
            <li><Link href="/blog/digital-marketing-west-midlands-small-business-guide" className="text-primary hover:underline">Digital marketing in the West Midlands: small business guide</Link></li>
            </ul>
          </div>
        </Section>

        {/* FAQs */}
        <Section id="faq" eyebrow="FAQ" title="Common Questions from Birmingham Businesses">
          <div className="max-w-3xl mx-auto">
            <FAQAccordion items={faqs} forceMount />
          </div>
        </Section>

        {/* CTA */}
        <Section gradient>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Ready to Grow Your Birmingham Business?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Book a free strategy call with our team. We&apos;ll review your current digital presence, identify growth
                opportunities, and outline a clear plan — with no obligation and no hard sell.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 rounded-xl bg-card/50 border border-border/50 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Call Us</p>
                  <p className="text-sm text-muted-foreground">Speak directly with our team about your Birmingham project.</p>
                </div>
              </div>
              <div className="p-6 rounded-xl bg-card/50 border border-border/50 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Email Us</p>
                  <p className="text-sm text-muted-foreground">Send us your brief to discuss your Birmingham project.</p>
                </div>
              </div>
            </div>

            <div className="text-center flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <AnimatedButton size="lg">
                  Book a Free Strategy Call
                  <ArrowRight className="w-4 h-4" />
                </AnimatedButton>
              </Link>
              <Link href="/services">
                <AnimatedButton variant="secondary" size="lg">
                  View All Services
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </Section>

        <Section>
          <div className="max-w-4xl mx-auto">
            <RelatedLinks
              title="Our Services in Birmingham"
              links={[
                { label: "SEO Services", href: "/seo" },
                { label: "Google Ads / PPC", href: "/google-ads" },
                { label: "Web Development", href: "/web-development" },
                { label: "Meta Ads", href: "/meta-ads" },
                { label: "Branding & Identity", href: "/branding" },
                { label: "All Locations", href: "/locations" },
              ]}
            />
          </div>
        </Section>
      </main>
    </div>
  )
}
