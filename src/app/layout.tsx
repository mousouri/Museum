import type { Metadata } from "next";
import { Playfair_Display, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Senzia — Museum of Art History",
  description:
    "Senzia is a digital museum of art history. Cross-fade spotlight masterpieces, inspect details under a conservator's lens, trace eight centuries on a proportional timeline, walk the galleries in a drag-to-look virtual tour, and listen to guided commentary.",
  keywords: [
    "art history",
    "museum",
    "Renaissance",
    "Baroque",
    "Impressionism",
    "virtual gallery",
    "audio guide",
  ],
  authors: [{ name: "Senzia Museum" }],
  openGraph: {
    title: "Senzia — Museum of Art History",
    description:
      "A digital museum of art history: spotlight masterpieces, magnify brushwork, trace eight centuries, walk the galleries, and listen to the audio guide.",
    siteName: "Senzia Museum",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Senzia — Museum of Art History",
    description:
      "A digital museum of art history: spotlight masterpieces, magnify brushwork, trace eight centuries, walk the galleries, and listen to the audio guide.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
