import "./globals.css";
import Navbar from "./src/components/navbar";
import type { ReactNode } from "react";

export const metadata = {
  title: "Sainthamaruthu Grand Jummah Mosque",
  description:
    "Official website of Sainthamaruthu Grand Jummah Mosque – built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-beige text-gray-800">
        {/* ✅ Navbar will now appear on every page */}
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
