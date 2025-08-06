import type { Metadata } from "next";
import { Geist, Geist_Mono, Public_Sans, Timmana } from "next/font/google";
import "./globals.css";
import { favicon } from "@/lib/favicon";
import TopBar from "@/components/layout/top-bar";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

const timmana = Timmana({
  weight: "400",
  variable: "--font-timmana",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinTrack - Financial Dashboard",
  description: "Track your finances with ease",
  icons: favicon,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${publicSans.variable} ${timmana.variable} antialiased`}
      >
        <div className="relative flex min-h-screen flex-col w-full">
          <TopBar />
          <main className="relative flex-1 w-full overflow-clip container mx-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
