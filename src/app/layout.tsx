import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Wedding of Raka & Alya",
  description:
    "Undangan pernikahan Raka dan Alya. Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir dan memberikan doa restu.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "The Wedding of Raka & Alya",
    description:
      "Undangan pernikahan Raka dan Alya. Kami menantikan kehadiran dan doa restu Anda.",
    images: [
      {
        url: "/images/og-wedding.png",
        width: 1200,
        height: 630,
        alt: "Undangan pernikahan Raka dan Alya",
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
      <body>{children}</body>
    </html>
  );
}
