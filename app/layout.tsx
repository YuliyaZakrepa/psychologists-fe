import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Header from "@/components/Header/Header";
import { Suspense } from "react";
import "./globals.css";
import AppProvider from "@/components/providers/AppProvider";
import AuthProvider from "@/components/providers/AuthProvider";

import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SITE_IMAGE,
} from "@/lib/store/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-family",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "psychologist",
    "psychologists in Ukraine",
    "online therapy",
    "book a psychologist",
    "psychological counseling",
    "mental health",
    "therapy session",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: "Psychologists Team" }],
  creator: "Psychologists Team",
  publisher: SITE_NAME,
  category: "travel",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: SITE_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: SITE_IMAGE,
  },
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
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{ children: React.ReactNode; modal: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <AppProvider>
          <AuthProvider>
            <Suspense fallback={<div style={{ height: "72px" }} />}>
              <Header />
            </Suspense>
            {children}
            {modal}
          </AuthProvider>
          <Toaster position="top-right" />
        </AppProvider>
      </body>
    </html>
  );
}
