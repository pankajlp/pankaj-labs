import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Same type system as nordneuron.com: Plex Sans for everything, Plex Mono
// only where text is raw input or code. The variables sit on <html> so the
// tokens in tokens.css can resolve them.
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pankaj.nordneuron.com"),
  title: "Pankaj Kumar — Research, Builds & Writing",
  description:
    "Research that rechecks published studies, local AI builds, live products, free tools and courses, and essays on AI agents by Pankaj Kumar.",
  openGraph: {
    title: "Pankaj Kumar — Research, Builds & Writing",
    description:
      "Research that rechecks published studies, local AI builds, live products, free tools and courses, and essays on AI agents.",
    url: "https://pankaj.nordneuron.com",
    siteName: "Pankaj Kumar",
    images: [{ url: "/architecture.png", width: 1200, height: 630, alt: "Pankaj Kumar" }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plex.variable} ${plexMono.variable}`}>
      <head>
        {/* Google Adsense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1339913868506845"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
