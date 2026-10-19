import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitDesk | Studio Management",
  description: "Manage clients, trainers, sessions, and studio revenue.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
