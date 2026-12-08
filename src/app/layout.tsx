import type { Metadata, Viewport } from "next";
import { Outfit, Work_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://callautomate.ai"),
  title: {
    default: "CallAutomate | AI Voice Agents & Phone Ordering for Restaurants",
    template: "%s | CallAutomate",
  },
  description:
    "CallAutomate builds AI voice agents, WhatsApp chatbots, and automated phone ordering systems for restaurants and takeaways, directly integrated with Toast, Clover, and Square POS.",
  keywords: [
    "AI voice agent for restaurants",
    "restaurant phone ordering AI",
    "automated takeaway phone system",
    "Toast POS AI phone ordering",
    "Clover AI restaurant ordering",
    "Square restaurant chatbot",
    "WhatsApp food ordering bot",
    "restaurant virtual receptionist",
    "hospitality AI phone system",
    "missed call restaurant recovery",
  ],
  authors: [{ name: "CallAutomate", url: "https://callautomate.ai" }],
  creator: "CallAutomate",
  publisher: "CallAutomate",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: "https://callautomate.ai",
  },
  openGraph: {
    title: "CallAutomate | AI Voice Agents & Phone Ordering for Restaurants",
    description:
      "Never miss an order again. 24/7 AI voice phone answering, WhatsApp ordering, and direct POS integration for restaurants and takeaways.",
    url: "https://callautomate.ai",
    siteName: "CallAutomate",
    locale: "en_IE",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CallAutomate - AI Voice Agents & Phone Ordering for Restaurants",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CallAutomate | AI Voice Agents for Restaurants",
    description:
      "Never miss a hungry customer. 24/7 AI phone answering and order taking wired directly into Toast, Clover, and Square POS.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://callautomate.ai/#organization",
      "name": "CallAutomate",
      "url": "https://callautomate.ai",
      "logo": "https://callautomate.ai/logo.png",
      "description":
        "CallAutomate builds AI voice agents, WhatsApp chatbots, and automated phone ordering systems for restaurants and takeaways, connected directly to Toast, Clover, and Square POS.",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+353-61-555-222",
        "contactType": "customer service",
        "email": "support@callautomate.ai",
        "availableLanguage": ["English"],
      },
      "sameAs": [
        "https://www.facebook.com/people/Call-Automate/61586211117004/",
        "https://www.linkedin.com/company/callautomate/",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://callautomate.ai/#software",
      "name": "CallAutomate Restaurant AI Voice Agent",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "All",
      "url": "https://callautomate.ai",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "EUR",
        "name": "Live Interactive Demo",
      },
      "featureList": [
        "24/7 AI Voice Phone Answering and Order Taking",
        "Direct POS Injection for Toast, Clover, and Square",
        "12-Line Simultaneous Call Concurrency",
        "WhatsApp & Meta AI Ordering Chatbots",
        "Kitchen Ticket Auto-Printing",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://callautomate.ai/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does setup take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Most restaurants are live within days. It depends on your menu size and POS, and we handle the connection and training for you.",
          },
        },
        {
          "@type": "Question",
          "name": "Which POS systems do you connect to?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Toast, Clover and Square are our core integrations. Tell us what you use and we'll confirm how it connects.",
          },
        },
        {
          "@type": "Question",
          "name": "What if a customer wants a real person?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The agent can pass the call or chat to your team whenever someone asks, or when it can't help with a request.",
          },
        },
        {
          "@type": "Question",
          "name": "Do I need a new phone number?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "No. We can work with your existing number so customers keep calling the one they already know.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I start with just one channel?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. Many owners start with the voice agent or WhatsApp and add the others later.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${workSans.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("ca-rm")=="1")document.documentElement.classList.add("rm")}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
