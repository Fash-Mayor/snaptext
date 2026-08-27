import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  title: "SnapText — Code Screenshot Generator",
  description:
    "Turn code, logs, or text into beautiful shareable images — right from your home screen.",
  applicationName: "SnapText",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SnapText",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    // Next emits the modern `mobile-web-app-capable` tag for
    // appleWebApp.capable; keep the legacy Apple-prefixed tag too so
    // standalone mode is still recognized on iOS versions before 17.4.
    "apple-mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#121212",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#121212]">{children}</body>
    </html>
  );
}
