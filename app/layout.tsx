import type { Metadata } from "next";
import AppProviders from "@/components/AppProviders";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Ayurveda", "Ayurvedic products", "Ayurvedic skin care", "Ayurvedic hair care", "natural cosmetics India", "Yubhi Ayurveda"],
  openGraph: { siteName: SITE_NAME, locale: "en_IN", type: "website" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Add your Search Console token as NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd} />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
