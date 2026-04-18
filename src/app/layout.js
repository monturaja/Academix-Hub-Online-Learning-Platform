import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Academix Hub | Online Learning Platform",
  description: "Learn without limits with top instructors globally.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen antialiased selection:bg-primary/20 bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
        <Providers>
          <Toaster position="top-center" />
          <Navbar />
          {/* Added wrapper with flex-grow to ensure footer stays at bottom */}
          <main className="flex-grow pt-24 pb-12 w-full">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}