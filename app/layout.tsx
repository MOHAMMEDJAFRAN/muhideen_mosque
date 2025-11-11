import "./globals.css";
import Navbar from "./src/components/navbar";

export const metadata = {
  title: "Kirulapone Jummah Masjid",
  description: "Official website of Kirulapone Jummah Masjid – built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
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
