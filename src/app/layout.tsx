import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TaxTalks - Know Your Tax, Stay Smart | Pakistan",
  description: "Know your tax, stay smart. Expert tax consultation services for individuals and businesses in Pakistan. FBR filing, SECP compliance, sales tax, and corporate advisory.",
  keywords: "tax consultation, FBR filing, income tax Pakistan, sales tax, SECP compliance, tax advisor Pakistan, TaxTalks",
  openGraph: {
    title: "TaxTalks - Know Your Tax, Stay Smart | Pakistan",
    description: "Know your tax, stay smart. Expert tax consultation services for individuals and businesses in Pakistan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#050505] text-[#F7F8F8] antialiased`}>
        {children}
      </body>
    </html>
  );
}
