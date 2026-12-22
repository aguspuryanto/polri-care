import type { Metadata, Viewport } from "next";
import { Gabarito, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({ subsets: ["latin"], display: "swap", variable: "--font-gabarito" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "POLRI CARE | Layanan Aspirasi Masyarakat",
  description: "Prototype layanan aspirasi dan pengaduan masyarakat.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${gabarito.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
