import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BUSINESS_NAME, CITY_PROVINCE } from "@/lib/business";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS_NAME} | Licensed Plumbers in ${CITY_PROVINCE}`,
  description: `${BUSINESS_NAME} provides 24/7 emergency plumbing, water heater installation, drain cleaning and general plumbing repair across ${CITY_PROVINCE}. Licensed, insured, WSIB covered.`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <body className={`${display.variable} ${body.variable} font-body antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
