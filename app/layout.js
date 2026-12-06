import "./globals.css";
import { SITE, SITE_TITLE } from "./site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  // No `title` here on purpose: the page renders its own <title> so it can
  // follow the open project. Two of them would be one too many.
  description: SITE.summary,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  keywords: [
    "brand identity",
    "packaging design",
    "graphic design",
    "web design",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE_TITLE,
    description: SITE.summary,
    url: "/",
    locale: SITE.locale,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — ${SITE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE.summary,
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* The ring rasterises its labels into the shader, so these four files
            are on the critical path: nothing is drawn until they land. Asked
            for up front rather than discovered halfway through the CSS. */}
        <link
          rel="preload"
          href="/Satoshi-Medium.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/Satoshi-Regular.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/Geist-Regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
