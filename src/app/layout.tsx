'use client'

import { Inter } from "next/font/google";
import "./globals.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./queryQlient";

const inter = Inter({
  subsets: ['cyrillic'],
  variable: '--font-inter',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="flex h-full min-h-screen">
      <body
        className={`${inter.variable} antialiased w-full h-full flex justify-center items-center`}
      >
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </body>
    </html>
  );
}
