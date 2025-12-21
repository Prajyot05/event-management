import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/lib/providers/query-provider";
import { SolanaProvider } from "@/lib/providers/solana-provider";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Event Management Platform",
  description: "Professional event management platform with comprehensive CRUD operations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-primary-950 text-primary-100`}>
        <QueryProvider>
          <SolanaProvider>
            {children}
            <Toaster position="top-right" theme="dark" richColors />
          </SolanaProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
