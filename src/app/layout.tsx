import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spudway To Heaven | Bosphorus Rock Kumpir",
  description: "Experience the ultimate cosmic Kumpir. Retro-maximalist Bosphorus Rock food truck.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col relative bg-[var(--background)] text-[var(--foreground)] font-sans">
        <div className="grainy-overlay"></div>
        {children}
      </body>
    </html>
  );
}
