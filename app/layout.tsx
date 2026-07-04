import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { Mic } from "lucide-react";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://interviewdb.example.com"),
  title: {
    default: "InterviewDB — real interview processes, mapped by candidates",
    template: "%s",
  },
  description:
    "An open-source database of real interview processes: rounds, questions asked, and honest advice — contributed by candidates via pull requests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-neutral-950 text-neutral-200 antialiased selection:bg-sky-500/30">
        <header className="border-b border-neutral-900">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-sm text-neutral-100 transition-colors hover:text-sky-400"
            >
              <Mic className="h-4 w-4 text-sky-400" strokeWidth={1.5} />
              InterviewDB
            </Link>
            <a
              href="/#share"
              className="font-mono text-xs text-neutral-500 transition-colors hover:text-sky-400"
            >
              + share yours
            </a>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
