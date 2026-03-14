import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Old House Restaurant - Authentic Dubai Dining",
  description: "Experience authentic Emirati and international cuisine in historic Old Dubai. Heritage ambiance, fresh ingredients, exceptional service. Reserve your table today.",
  keywords: "Old House Restaurant, Dubai restaurants, Old Dubai dining, Emirati cuisine, Al Fahidi restaurants, traditional Arabic restaurant, fresh seafood Dubai, heritage dining",
  metadataBase: new URL("https://www.oldhouserestaurant.ae"),
  alternates: {
    canonical: "https://www.oldhouserestaurant.ae",
  },
  openGraph: {
    title: "Old House Restaurant - Authentic Heritage Dining in Old Dubai",
    description: "Discover culinary excellence in a beautifully restored traditional Emirati house. Premium Emirati, Persian, and international cuisine.",
    url: "https://www.oldhouserestaurant.ae",
    siteName: "Old House Restaurant",
    type: "website",
    images: [
      {
        url: "http://img.b2bpic.net/free-photo/beautiful-castle-architecture_23-2150754845.jpg",
        alt: "Old House Restaurant Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Old House Restaurant - Authentic Emirati Dining",
    description: "Experience heritage cuisine in historic Old Dubai. Fresh ingredients, professional service, luxury ambiance.",
    images: ["http://img.b2bpic.net/free-photo/beautiful-castle-architecture_23-2150754845.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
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
          className={`${playfairDisplay.variable} ${lato.variable} ${halant.variable} ${inter.variable} antialiased`}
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