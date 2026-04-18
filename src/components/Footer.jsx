"use client";
import Link from "next/link";
import {
  BookOpen,
  Mail,
} from "lucide-react";

const Twitter = ({ size = 24, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;
const Facebook = ({ size = 24, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const Instagram = ({ size = 24, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const Linkedin = ({ size = 24, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>;

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 mt-20">

      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* 🔥 Top Gradient Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent mb-12"></div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-16">

          {/* Logo + About */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary text-white p-2 rounded-xl shadow-md">
                <BookOpen size={22} />
              </div>
              <h1 className="font-extrabold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
                Academix Hub
              </h1>
            </Link>

            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
              Empowering learners worldwide with premium courses from top instructors.
            </p>

            {/* Trust line */}
            <p className="text-xs text-gray-400 mb-5">
              🌍 Trusted by 10,000+ learners worldwide
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 text-gray-400">
              <Twitter className="hover:text-primary cursor-pointer transition" size={18} />
              <Facebook className="hover:text-primary cursor-pointer transition" size={18} />
              <Instagram className="hover:text-primary cursor-pointer transition" size={18} />
              <Linkedin className="hover:text-primary cursor-pointer transition" size={18} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="hover:text-primary hover:translate-x-1 transition">Home</Link></li>
              <li><Link href="/courses" className="hover:text-primary hover:translate-x-1 transition">All Courses</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary hover:translate-x-1 transition">Dashboard</Link></li>
              <li><Link href="/contact" className="hover:text-primary hover:translate-x-1 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Categories</h3>
            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/courses?category=development" className="hover:text-primary hover:translate-x-1 transition">Web Development</Link></li>
              <li><Link href="/courses?category=design" className="hover:text-primary hover:translate-x-1 transition">UX/UI Design</Link></li>
              <li><Link href="/courses?category=business" className="hover:text-primary hover:translate-x-1 transition">Business</Link></li>
              <li><Link href="/courses?category=marketing" className="hover:text-primary hover:translate-x-1 transition">Marketing</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Stay Updated</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Get latest courses &amp; offers directly in your inbox.
            </p>

            <div className="bg-gray-50 dark:bg-gray-800/50 backdrop-blur-md p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="flex">
                <div className="relative flex-grow">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-transparent border border-gray-200 dark:border-gray-700 rounded-l-lg py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                  <Mail size={16} className="absolute left-3 top-2.5 text-gray-400" />
                </div>

                <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 rounded-r-lg text-sm font-semibold hover:scale-105 transition-all shadow-md">
                  Subscribe
                </button>
              </div>
            </div>

            {/* App buttons */}
            <div className="flex gap-3 mt-4">
              <button className="bg-black text-white px-3 py-1 rounded-md text-xs">App Store</button>
              <button className="bg-black text-white px-3 py-1 rounded-md text-xs">Google Play</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">

          <p>&copy; {new Date().getFullYear()} Academix Hub. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition">Privacy</Link>
            <Link href="#" className="hover:text-primary transition">Terms</Link>
            <Link href="#" className="hover:text-primary transition">Cookies</Link>
          </div>
        </div>

        {/* Security line */}
        <p className="text-center text-xs text-gray-400 mt-4">
          🔒 Secure platform • Privacy protected
        </p>

      </div>
    </footer>
  );
}