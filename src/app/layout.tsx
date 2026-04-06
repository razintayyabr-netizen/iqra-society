import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PayPalProvider from "@/components/PayPalProvider";

export const metadata: Metadata = {
  title: "Iqra Society | Educating Rohingya Children & Rebuilding Myanmar's Future",
  description: "Iqra Society is a non-profit, community-led organization founded by Rohingya people, working across Myanmar to provide quality education for all children.",
  keywords: "Rohingya education Myanmar, Education for Rohingya children, Genocide and education access, Iqra Society Rohingya, Myanmar inter-community schools, Rohingya-founded NGO",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PayPalProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </PayPalProvider>
      </body>
    </html>
  );
}
