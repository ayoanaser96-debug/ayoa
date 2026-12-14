import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Aya Naser | Co-founder & Technical Lead",
    template: "%s | Aya Naser"
  },
  description: "Co-founder and Technical Lead at UTU Engineer, building web, mobile and AI platforms. Based in Baghdad, Iraq.",
  keywords: [
    "Operations Manager",
    "Team Leadership",
    "Database Management",
    "Programming",
    "HR Management",
    "Project Management",
    "Iraq",
    "Baghdad",
    "Education Sector",
    "Coordinator",
    "Mobile App Development",
    "Oracle Database",
    "SQL",
    "Aya Naser",
    "Operations Excellence"
  ],
  authors: [{ name: "Aya Naser Saadoon" }],
  creator: "Aya Naser Saadoon",
  publisher: "Aya Naser",
  metadataBase: new URL('https://ayanaser.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Aya Naser | Co-founder & Technical Lead",
    description: "Co-founder and Technical Lead at UTU Engineer, building web, mobile and AI platforms. Based in Baghdad, Iraq.",
    siteName: "Aya Naser Portfolio",
    images: [
      {
        url: "/aya-profile.jpg",
        width: 1200,
        height: 630,
        alt: "Aya Naser - Technical Lead",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aya Naser | Co-founder & Technical Lead",
    description: "Co-founder and Technical Lead at UTU Engineer, building web, mobile and AI platforms. Based in Baghdad, Iraq.",
    images: ["/aya-profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon1.png', type: 'image/png' }
    ],
    apple: [
      { url: '/apple-icon.png' }
    ],
  },
  manifest: '/manifest.json',
  verification: {
    // Add your verification codes here when you have them
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden"
        >
          <img
            src="/aya-profile.jpg"
            alt=""
            className="w-full h-full object-cover"
            style={{
              opacity: 0.28,
              objectPosition: "center 20%",
            }}
          />
        </div>
        {children}
      </body>
    </html>
  );
}
