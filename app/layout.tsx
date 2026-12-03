import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
export const metadata: Metadata = {
  title: "HandBridge — A little help makes a big difference",
  description: "Discover nearby help requests, offer your skills, and build a stronger community with HandBridge."
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><SiteChrome>{children}</SiteChrome></body></html>;
}
