import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Notesy",
  description: "A tiny notes app — eval target for IQ Source hackathon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 text-zinc-900 min-h-screen">
        <main className="max-w-3xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
