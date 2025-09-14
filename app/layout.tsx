import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Universe Ex",
  description: "O Futuro da Exploração Espacial",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className="bg-[url('/bg-universe.jpg')] bg-cover bg-center bg-no-repeat min-h-screen flex flex-col">
        <Navbar />
          <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
