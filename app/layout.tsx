// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "./ThemeRegistry";
import Header from "./components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "سایت شما",
  description: "توضیحات سایت",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={inter.className}>
        <ThemeRegistry>
          <Header />
          <main className="pt-20">
            {" "}
            {/* فاصله برای هدر ثابت */}
            {children}
          </main>
        </ThemeRegistry>
      </body>
    </html>
  );
}
