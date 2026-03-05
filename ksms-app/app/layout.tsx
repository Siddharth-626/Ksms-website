import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kamachi Shanmugam Matriculation Higher Secondary School",
    template: "%s | KSMS School",
  },
  description:
    "Kamachi Shanmugam Matriculation Higher Secondary School in Cuddalore OT, Tamil Nadu — nurturing academic excellence, skill development, and sports achievement since decades.",
  keywords: [
    "KSMS School",
    "Kamachi Shanmugam Matriculation",
    "Cuddalore school",
    "Higher Secondary School Tamil Nadu",
    "best school Cuddalore OT",
    "matriculation school Cuddalore",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "KSMS School",
    title: "Kamachi Shanmugam Matriculation Higher Secondary School",
    description:
      "Nurturing academic excellence, skill development, and sports achievement in Cuddalore OT, Tamil Nadu.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${nunito.variable}`}>
      <body className="antialiased font-body bg-cream text-navy-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
