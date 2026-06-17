import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FANEX Moving | Premium Moving Services Across California",
  description: "Premium local and long-distance moving services across California.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
