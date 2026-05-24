import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoveX Mobility Platform",
  description: "AI-powered rides, drivers, safety, and operations."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

