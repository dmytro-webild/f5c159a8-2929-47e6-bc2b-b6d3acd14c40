import type { Metadata } from "next";
import { Libre_Baskerville } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thecoast.com"),
  title: "The Coast | Luxury Beachfront Restaurant & Cafe in Visakhapatnam",  description: "Experience coastal dining at its finest at The Coast. Fresh flavors, ocean views, and unforgettable moments in Visakhapatnam, India. Reserve your table or WhatsApp us!",  keywords: "Best Restaurant in Visakhapatnam, Beachfront Restaurant Visakhapatnam, Seafood Restaurant Vizag, Fine Dining Visakhapatnam, Family Restaurant Beach Road Vizag, The Coast Visakhapatnam, Luxury Restaurant Visakhapatnam, Cafe Visakhapatnam, Dining Visakhapatnam, Visakhapatnam Food, Indian Coastal Cuisine, Visakhapatnam Tourism",  openGraph: {
    title: "The Coast | Luxury Beachfront Restaurant & Cafe in Visakhapatnam",    description: "Experience coastal dining at its finest at The Coast. Fresh flavors, ocean views, and unforgettable moments in Visakhapatnam, India. Reserve your table or WhatsApp us!",    url: "https://thecoast.com",    siteName: "The Coast",    images: [{
      url: "http://img.b2bpic.net/free-photo/miami-bayside-marketplace_23-2151599513.jpg",      alt: "The Coast Beachfront Restaurant"
    }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",    title: "The Coast | Luxury Beachfront Restaurant & Cafe in Visakhapatnam",    description: "Experience coastal dining at its finest at The Coast. Fresh flavors, ocean views, and unforgettable moments in Visakhapatnam, India. Reserve your table or WhatsApp us!",    images: ["http://img.b2bpic.net/free-photo/miami-bayside-marketplace_23-2151599513.jpg"]
  },
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: "https://thecoast.com"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${libreBaskerville.variable} ${inter.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}