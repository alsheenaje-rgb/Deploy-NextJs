import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Alsheena Je | Portfolio",
  description: "My First Next.js Project",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100 text-slate-800 selection:bg-pink-200">
        <main className="flex-1 flex flex-col justify-center items-center p-6">
          {children}
        </main>
      </body>
    </html>
  );
}