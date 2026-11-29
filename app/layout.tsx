import type { Metadata, Viewport } from "next";
import { Quicksand, Be_Vietnam_Pro } from "next/font/google";
import { ModalProvider } from "@/components/ui/ModalProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { GlobalDragScroll } from "@/components/ui/GlobalDragScroll";
import { GlobalClickSparkle } from "@/components/ui/GlobalClickSparkle";
import { FestiveAmbientEffect } from "@/components/ui/FestiveAmbientEffect";
import "./globals.css";

const fontQuicksand = Quicksand({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meowbuy.site"),
  title: {
    default: "MeowBuy — Hoàn Tiền Đến 80% Shopee, TikTok Shop & Lazada",
    template: "%s | MeowBuy",
  },
  description:
    "Hoàn tiền đến 80% hoa hồng khi mua sắm Shopee, Lazada & TikTok Shop tự động về ví MeowBuy. Rút tiền từ 10.000đ về tài khoản ngân hàng hoặc ví MoMo. Miễn phí 100%.",
  keywords: [
    "MeowBuy",
    "meowbuy",
    "meowbuy site",
    "meowbuy.site",
    "hoàn tiền 80%",
    "hoàn tiền 80% shopee",
    "hoàn tiền shopee 80%",
    "hoàn tiền tiktok 80%",
    "hoàn tiền meowbuy",
    "hoàn tiền shopee",
    "hoàn tiền lazada",
    "hoàn tiền tiktok shop",
    "affiliate hoàn tiền",
    "mua sắm hoàn tiền",
    "tích nơ hoàn tiền",
  ],
  authors: [{ name: "MeowBuy", url: "https://meowbuy.site" }],
  creator: "MeowBuy",
  publisher: "MeowBuy",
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
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MeowBuy",
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  themeColor: "#FF6D9E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

import { Suspense } from "react";
import { UserActivityTracker } from "@/components/analytics/UserActivityTracker";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${fontQuicksand.variable}`} suppressHydrationWarning>
      <body className={`${beVietnamPro.className} selection:bg-primary-200 selection:text-primary-600`} suppressHydrationWarning>
        <Suspense fallback={null}>
          <UserActivityTracker />
        </Suspense>
        <ServiceWorkerRegister />
        <GlobalDragScroll />
        <FestiveAmbientEffect />
        <ToastProvider>
          <ModalProvider>{children}</ModalProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

