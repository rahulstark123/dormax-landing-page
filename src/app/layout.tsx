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
  title: "DOMRAX — Crafting the Future",
  description: "DOMRAX is a next-generation technology company building meaningful technology that empowers people, businesses, and future generations.",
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
