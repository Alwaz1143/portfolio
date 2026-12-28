import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Snowfall } from "@/components/effects/snowfall";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alwaz.tech"),
  title: "Saiyed Alwaz Hussain — Developer Portfolio",
  description: "Developer portfolio of Saiyed Alwaz Hussain.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <Snowfall />
        {children}
      </body>
    </html>
  );
}
