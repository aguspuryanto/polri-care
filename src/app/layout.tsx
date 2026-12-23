import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", variable: "--font-roboto" });

export const metadata: Metadata = {
  title: "POLRI CARE | Layanan Aspirasi Masyarakat",
  description: "Prototype layanan aspirasi dan pengaduan masyarakat.",
};

export const viewport: Viewport = {
  themeColor: "#06317f",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={roboto.variable}>
      <body>{children}</body>
    </html>
  );
}
