import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "The Map Ventures | GIS, Remote Sensing & Geospatial Intelligence",
  description: "Enterprise-grade GIS solutions, remote sensing workflows, interactive web maps, and geospatial analytics. We transform complex spatial data into actionable intelligence.",
  icons: {
    icon: "/Logo/The Map Ventures Logo.png",
    shortcut: "/Logo/The Map Ventures Logo.png",
    apple: "/Logo/The Map Ventures Logo.png",
  },
  keywords: [
    "GIS",
    "Remote Sensing",
    "Geospatial Intelligence",
    "Satellite Imagery",
    "Web Mapping",
    "PostGIS",
    "ArcGIS",
    "QGIS",
    "Spatial Analysis",
    "Mapbox",
    "The Map Ventures"
  ],
  authors: [{ name: "The Map Ventures" }],
  openGraph: {
    title: "The Map Ventures | GIS & Remote Sensing Solutions",
    description: "Transforming complex spatial data into actionable intelligence. Learn how our professional GIS & remote sensing services drive better decisions.",
    url: "https://themapventures.com",
    siteName: "The Map Ventures",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Map Ventures | GIS & Remote Sensing Solutions",
    description: "Enterprise-grade GIS solutions, remote sensing workflows, and interactive web maps.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "The Map Ventures",
    "description": "Enterprise-grade GIS, remote sensing, and geospatial intelligence service provider.",
    "url": "https://themapventures.com",
    "logo": "https://themapventures.com/logo.png",
    "email": "themapventures@gmail.com",
    "telephone": "+923337726190",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "PK"
    },
    "sameAs": [
      "https://www.linkedin.com/company/the-map-ventures"
    ]
  };

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="antialiased bg-white text-slate-900 min-h-screen flex flex-col justify-between">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
