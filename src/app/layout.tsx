import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kedhareswer — Design and front-end",
  description: "A portfolio of brand websites, product interfaces, and motion by Kedhareswer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
