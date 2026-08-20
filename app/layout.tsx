import "@/app/globals.css";

import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import { inter, jetBrainsMono, spaceGrotesk } from "@/lib/fonts";

import { siteConfig } from "../config/site";

export const metadata: Metadata = {
  title: {
    default: "OnlyWayOnline - Web Development Agency | Strategy. Impact. Growth.",
    template: `%s - ${siteConfig.name}`,
  },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: [
    "Web development agency",
    "SaaS platforms development",
    "E-commerce websites",
    "Technical SEO agency",
    "Website redesign and modernization",
    "Responsive web design",
    "Custom web applications",
    "Next.js development agency",
    "OnlyWayOnline",
  ],
  authors: [
    {
      name: "OnlyWayOnline",
      url: siteConfig.url,
    },
  ],
  creator: "OnlyWayOnline",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "OnlyWayOnline - Web Development Agency | Strategy. Impact. Growth.",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "OnlyWayOnline - Web Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OnlyWayOnline - Web Development Agency",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@onlywayonline",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "4FcKfWmgMkxO_aSLBquGCHEyMI8CH66LkZdKcgofl64",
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
      className="light"
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <meta name="google-site-verification" content="4FcKfWmgMkxO_aSLBquGCHEyMI8CH66LkZdKcgofl64" />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-4NKFN76XEG"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-4NKFN76XEG');
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} bg-background font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
