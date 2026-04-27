import type { Metadata } from "next";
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
  title: "ReservaPro | Agenda online para negocios con citas",
  description:
    "Demo de sistema de agenda online para centros esteticos, consultorios, barberias y negocios que trabajan con citas. Reserva servicios, selecciona horarios y gestiona citas desde un panel administrativo.",
  keywords: [
    "agenda online",
    "sistema de citas",
    "reservas online",
    "agenda para consultorios",
    "agenda para centros esteticos",
    "software para citas",
    "reservas por WhatsApp",
    "sistema de reservas Ecuador",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
