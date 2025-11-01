import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Fire Nickname Generator - Stylish FF Names",
  description: "Generate stylish Free Fire nicknames with special characters, symbols, and fancy fonts. Create unique FF names instantly!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
