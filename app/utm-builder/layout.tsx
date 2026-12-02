import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Free UTM Builder for GA4 Campaign URLs | Linkedo",
  description:
    "Free UTM builder: add source, medium and campaign tags to any link and see where clicks show up in GA4. Naming tips, examples and FAQs by Linkedo.",
  alternates: { canonical: "/utm-builder" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Free UTM Builder for GA4 Campaign URLs | Linkedo",
    description:
      "Free UTM builder: add source, medium and campaign tags to any link and see where clicks show up in GA4. Naming tips, examples and FAQs by Linkedo.",
    url: "https://linkedo.co.uk/utm-builder",
    siteName: "Linkedo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Linkedo Free UTM Builder",
      },
    ],
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free UTM Builder for GA4 Campaign URLs | Linkedo",
    description:
      "Free UTM builder: add source, medium and campaign tags to any link and see where clicks show up in GA4. Naming tips, examples and FAQs by Linkedo.",
    images: ["/og-image.jpg"],
  },
}

export default function UTMBuilderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
