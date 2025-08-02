import type { Metadata } from "next";
import "./globals.css";
import { Syne } from "next/font/google";

const syne = Syne({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-syne",
});

export const metadata: Metadata = {
  title: "Nicolas Moro - Websites",
  description:
    "Crio sites modernos, rápidos, funcionais e responsivos para empresas e negócios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={syne.variable}>
      <body className={`antialiased`}>{children}</body>
    </html>
  );
}
