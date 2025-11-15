import "./globals.css";
import type { ReactNode } from "react";
import LayoutWrapper from "./src/components/LayoutWrapper";

export const metadata = {
  title: "Sainthamaruthu Grand Jummah Mosque",
  description:
    "Official website of Sainthamaruthu Grand Jummah Mosque – built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-beige text-gray-800">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
