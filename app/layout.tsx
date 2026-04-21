import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aiseotexas.com'),
  title: {
    default: 'AI SEO of Texas | Professional AI-Powered SEO for Texas Businesses',
    template: '%s | AI SEO of Texas',
  },
  description: 'Get more customers with AI-powered SEO starting at $200/month. Built for Texas businesses.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <header className="bg-zinc-900 text-white border-b border-zinc-800 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center">
                <span className="text-black font-bold text-xl">A</span>
              </div>
              <span className="font-semibold text-2xl tracking-tight">AI SEO of Texas</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
              <Link href="/what-is-seo" className="hover:text-gray-300 transition-colors">What is SEO?</Link>
              <Link href="/how-it-works" className="hover:text-gray-300 transition-colors">How It Works</Link>
              <Link href="/pricing" className="hover:text-gray-300 transition-colors">Pricing</Link>
              <Link href="/results" className="hover:text-gray-300 transition-colors">Results</Link>
              <Link href="/contact" className="hover:text-gray-300 transition-colors">Contact</Link>
            </div>

            <Link 
              href="#contact" 
              className="bg-white text-black px-6 py-3 rounded-2xl text-sm font-semibold hover:bg-gray-200 transition-colors"
            >
              Get Free Audit
            </Link>
          </div>
        </header>
        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
