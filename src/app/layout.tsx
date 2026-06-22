import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Compromise-free Pathfinding",
  description: "Interactive Polyanya-style pathfinding on a navigation mesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
