import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "DigitalBoost Marketing",
  description: "Online Marketing Company",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-50 to-purple-50">
        {/* Navbar */}
        <nav className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-5 flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-extrabold tracking-wide">
            🚀 DigitalBoost
          </h1>
          <div className="space-x-6 font-semibold">
            <Link href="/" className="hover:text-yellow-300">Home</Link>
            <Link href="/blog" className="hover:text-yellow-300">Blog</Link>
          </div>
        </nav>

        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-center p-6 mt-10">
          <p className="font-medium">
            © 2026 DigitalBoost Marketing · Growth Made Simple ✨
          </p>
        </footer>
      </body>
    </html>
  );
}
