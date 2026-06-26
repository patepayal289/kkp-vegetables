import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "KKP Vegetable Suppliers | Fresh Wholesale & Retail Vegetables",
  description: "KKP Vegetable Suppliers is a trusted wholesale and retail supplier of premium quality, farm-fresh vegetables. Delivering daily fresh produce to hotels, restaurants, supermarkets, and retail markets.",
  keywords: ["vegetables", "fresh vegetables", "wholesale vegetable supplier", "hotel vegetable supply", "farm fresh", "KKP Vegetables"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${poppins.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full font-poppins bg-[#F9FBF9] text-gray-800 antialiased">
        {children}
      </body>
    </html>
  );
}
