import type { Metadata } from "next";
import { Inter, Lora, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { COMPANY } from "@/lib/seo/constants";
import { SiteNav } from "@/components/layout/site-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { AuthProvider } from "@/components/providers/auth-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.o4ainnovations.com"),
  title: {
    default: "O4A Innovations | Nigeria-based Investment Company",
    template: "%s | O4A",
  },
  description:
    "O4A Innovations is a Nigeria-based investment company that builds, operates, and invests in software businesses and selected ventures. Explore our companies and products on O4A World.",
  openGraph: {
    type: "website",
    siteName: "O4A",
    title: "O4A Innovations | Nigeria-based Investment Company",
    description:
      "O4A Innovations is a Nigeria-based investment company that builds, operates, and invests in software businesses and selected ventures. Explore our companies and products on O4A World.",
  },
  alternates: {
    canonical: COMPANY.url,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [{ rel: "manifest", url: "/manifest.webmanifest" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${playfair.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-serif antialiased">
        <AuthProvider>
          <ThemeProvider>
            <SiteNav />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
      <Analytics />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${COMPANY.gaId}`}></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${COMPANY.gaId}');
          `,
        }}
      />
    </html>
  );
}
