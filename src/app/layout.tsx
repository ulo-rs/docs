import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// For IPA only (.font-ipa). Geist has no IPA Extensions; Noto Sans has them
// and positions combining tone marks, so the transcription renders the same
// on every platform. Not preloaded: unicode-range fetches it only where used.
const notoIpa = Noto_Sans({
  variable: "--font-ipa",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  preload: false,
});

const TITLE = "Ulo: a modular Rust framework for server applications";
const DESCRIPTION =
  "Ulo organises Rust server applications into modules, controllers and injectable services, with one set of guards, interceptors and error handlers across HTTP, WebSocket, RPC, gRPC and GraphQL. It serves on hyper, or inside axum, actix-web, poem, rocket or salvo.";

// Set NEXT_PUBLIC_SITE_URL to the deployed origin so shared links resolve the
// OG image. Vercel supplies its own production host; localhost is the fallback
// for a local build.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { template: "%s | Ulo", default: TITLE },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Ulo",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
      className={`${geistSans.variable} ${geistMono.variable} ${notoIpa.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col antialiased">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
