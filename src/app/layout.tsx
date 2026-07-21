import type { Metadata } from "next";
import { Space_Grotesk, Inter, Michroma } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const michroma = Michroma({
  variable: "--font-michroma",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://domrax.com"),
  title: {
    default: "DOMRAX — Crafting the Future",
    template: "%s | DOMRAX",
  },
  description: "DOMRAX is a next-generation technology company building meaningful technology that empowers people, businesses, and future generations.",
  keywords: [
    "DOMRAX",
    "Domrax",
    "Ansh Apps",
    "future technology",
    "innovative software",
    "next-gen technologies",
    "meaningful technology",
    "software development",
    "creative tech studio",
    "empowering business technology"
  ],
  authors: [{ name: "DOMRAX" }],
  creator: "DOMRAX",
  publisher: "DOMRAX",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/domrax%20favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/domrax%20favicon.png", sizes: "96x96", type: "image/png" },
      { url: "/domrax%20favicon.png", sizes: "192x192", type: "image/png" },
      { url: "/domrax%20favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/domrax%20favicon.png",
    apple: [
      { url: "/domrax%20favicon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "DOMRAX — Crafting the Future",
    description: "DOMRAX is a next-generation technology company building meaningful technology that empowers people, businesses, and future generations.",
    url: "https://domrax.com",
    siteName: "DOMRAX",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/blue_planet.png",
        width: 1200,
        height: 630,
        alt: "DOMRAX — Crafting the Future",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DOMRAX — Crafting the Future",
    description: "DOMRAX is a next-generation technology company building meaningful technology that empowers people, businesses, and future generations.",
    images: ["/blue_planet.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${michroma.variable} scroll-smooth`}
    >
      <body className="bg-black text-white font-inter font-light overflow-x-hidden md:cursor-none select-none min-h-screen">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
