import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import type { ReactNode } from "react";
import { wedding } from "@/data/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const coupleNames = `${wedding.couple.pria.namaPanggilan} & ${wedding.couple.wanita.namaPanggilan}`;
const fullNames = `${wedding.couple.pria.namaLengkap} dan ${wedding.couple.wanita.namaLengkap}`;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `The Wedding of ${coupleNames}`,
  description: `Undangan pernikahan ${fullNames}. Kami mengundang Anda untuk hadir dan memberikan doa restu.`,
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: `The Wedding of ${coupleNames}`,
    description: `Undangan pernikahan ${fullNames}. Kami menantikan kehadiran dan doa restu Anda.`,
    images: [
      {
        url: "/images/og-wedding.png",
        width: 1200,
        height: 630,
        alt: `Undangan pernikahan ${coupleNames}`,
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${cormorant.variable} ${lora.variable}`}>{children}</body>
    </html>
  );
}
