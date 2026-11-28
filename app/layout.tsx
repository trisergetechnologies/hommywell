import type { Metadata } from "next";
import { Suspense } from "react";
import { Outfit, DM_Sans } from "next/font/google";

import AppChrome from "@/components/layout/AppChrome";
import { StoreProvider } from "@/src/context/StoreContext";

import "./globals.css";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hommywell — Now Launching",
  description:
    "Hommywell is a new home appliance brand for Indian homes. Heaters, geysers, fans, and lighting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface font-sans text-ink">
        <StoreProvider>
          <Suspense fallback={<div className="flex-1">{children}</div>}>
            <AppChrome>{children}</AppChrome>
          </Suspense>
        </StoreProvider>
      </body>
    </html>
  );
}
