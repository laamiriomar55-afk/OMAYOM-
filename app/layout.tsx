import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
export const metadata: Metadata = { title: "OMAYOM — One World. One Marketplace.", description: "Buy. Sell. Connect." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}</body></html>;
}
