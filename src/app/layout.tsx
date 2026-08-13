import type { Metadata } from "next";
import { DM_Sans, Space_Mono, Syne } from "next/font/google";
import { brand } from "@/config/brand";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const title = `${brand.brandName} — ${brand.tagline.primary}`;
const description = `${brand.tagline.primary} ${brand.tagline.secondary}`;

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const ogImage = new URL("/og-image.png", siteUrl).toString();

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: brand.brandName,
    icons: {
      icon: [
        { url: "/favicon.png", type: "image/png" },
        { url: "/icon.png", type: "image/png", sizes: "512x512" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: brand.brandName,
      title,
      description,
      images: [
        {
          url: ogImage,
          secureUrl: ogImage,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: brand.brandName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = getSiteUrl();
  const ogImage = new URL("/og-image.png", siteUrl).toString();

  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `:root { --accent: ${brand.accentColor}; }`,
          }}
        />
        {/* Explicit tags help WhatsApp when crawlers skip Next metadata */}
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:secure_url" content={ogImage} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:image" content={ogImage} />
      </head>
      <body className="grain bg-background font-body text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
