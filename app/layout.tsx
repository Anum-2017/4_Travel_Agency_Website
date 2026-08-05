import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wandervista-travels.example.com"),
  title: {
    default: "WanderVista Travels — Explore The World Beyond Imagination",
    template: "%s | WanderVista Travels",
  },
  description:
    "Discover hand-crafted luxury travel experiences across beaches, mountains, adventure and cultural escapes. Premium tours, seamless booking, unforgettable journeys.",
  keywords: [
    "travel agency",
    "luxury travel",
    "tour packages",
    "vacation",
    "destination",
    "holiday",
  ],
  authors: [{ name: "WanderVista Travels" }],
  openGraph: {
    title: "WanderVista Travels — Explore The World Beyond Imagination",
    description:
      "Premium hand-crafted travel experiences across beaches, mountains, adventure and cultural escapes.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "WanderVista Travels",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bodoni.variable} ${jost.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </div>
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
