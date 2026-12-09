import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";

import { SITE } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const title = "Jenix Heights, Mahim West | 1 BHK and 1+1 Jodi (3 BHK) Sea-View Homes";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  keywords: [
    "Jenix Heights",
    "Mahim West flats",
    "1 BHK in Mahim",
    "1+1 Jodi Mahim",
    "3 BHK Jodi in Mahim",
    "new launch Mahim",
    "sea view flats Mumbai",
    "Alif Constructions",
    "Jenix Group",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title,
    description: SITE.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#7f2c17",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${montserrat.variable} ${cormorant.variable} antialiased`}>
      <body className="min-h-full overflow-x-clip pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0">{children}</body>
    </html>
  );
}
