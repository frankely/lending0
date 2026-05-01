import type { Metadata } from "next";
import "./globals.css";
import { ProtoBanner } from "@/components/ProtoBanner";

export const metadata: Metadata = {
  title: "lending0 — borrower app (prototype)",
  description: "Throwaway visual prototype.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased min-h-screen">
        <ProtoBanner />
        {children}
      </body>
    </html>
  );
}
