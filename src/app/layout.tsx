import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gsvalab.com"),
  title: {
    default: "GSVA Lab — Free Browser PDF, Image, Dev & Home Tools",
    template: "%s | GSVA Lab",
  },
  description:
    "Free browser-based PDF tools, image & PNG compressors, video/audio converters, JSON/CSV utilities, and home renovation calculators. 100% client-side, zero uploads.",
  keywords: [
    "free pdf tools",
    "online pdf compressor",
    "split pdf free",
    "protect pdf online",
    "free image compressor",
    "compress png online",
    "video to gif converter",
    "client-side web tools",
    "browser utilities",
    "json formatter",
    "csv to json converter",
    "password generator",
    "paint calculator",
    "concrete calculator",
    "tile wastage calculator",
    "GSVA Lab",
  ],
  applicationName: "GSVA Lab",
  authors: [{ name: "GSVA Lab", url: "https://gsvalab.com" }],
  creator: "GSVA Lab",
  publisher: "GSVA Lab",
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
  openGraph: {
    type: "website",
    siteName: "GSVA Lab",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#090A0C",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#090A0C] text-[#F5F5F7]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
