"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { BookOpen, Phone, User, Home as HomeIcon, LayoutDashboard, Menu, X, Sun, Moon, Bell, Heart, Search } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { data: session, status } = useSession();

  // Check dark mode state on mount
  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const links = [
    { name: "Home", href: "/", icon: HomeIcon },
    { name: "Courses", href: "/courses", icon: BookOpen },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Instructors", href: "/instructions", icon: User },
    { name: "Contact", href: "/contact", icon: Phone },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-slate-100 dark:border-gray-800 px-4 lg:px-12 py-4 flex justify-between items-center transition-colors duration-300">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <div className="text-[#fb8c00] transition-transform duration-300 group-hover:scale-105">
          <BookOpen fill="currentColor" className="text-[#fb8c00]/20" size={32} strokeWidth={2} />
        </div>
        <h1 className="font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight">
          Academix Hub
        </h1>
      </Link>

      {/* Desktop Navigation & Actions */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">

        {/* Navigation Links */}
        <div className="flex items-center gap-6 font-medium">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-bold transition-colors duration-200 ${isActive
                  ? "text-[#325243] dark:text-[#4ecdc4]"
                  : "text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 w-full h-[3px] bg-[#325243] dark:bg-[#4ecdc4] rounded-full"></span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Separator */}
        <div className="h-6 w-px bg-slate-200 dark:bg-gray-700 hidden lg:block"></div>

        {/* Search, Icons & Profile */}
        <div className="flex items-center gap-4 text-slate-600 dark:text-gray-300">

          {/* Search */}
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-3 py-1.5 text-sm rounded-full border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#325243]/20 transition-all w-40 xl:w-56"
            />
          </div>

          {/* Icons */}
          <Heart className="cursor-pointer hover:text-rose-500 transition-colors" size={20} />
          <Bell className="cursor-pointer hover:text-[#fb8c00] transition-colors" size={20} />

          {/* Dark Mode Toggle */}
          <button onClick={toggleDarkMode} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors">
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
          </button>

          {/* Profile / Auth Buttons */}
          {status === "loading" ? (
            <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#325243] animate-spin"></div>
          ) : session ? (
            <div className="relative group">
              <button className="flex items-center justify-center w-8 h-8 rounded-full bg-[#325243] text-white hover:bg-[#233a30] transition-colors">
                <span className="text-sm font-bold">{session.user.name?.[0]?.toUpperCase() || <User size={18} />}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 shadow-xl border border-slate-100 dark:border-gray-800 rounded-xl hidden group-hover:block transition-all transform origin-top-right overflow-hidden">
                <div className="py-3 px-4 border-b border-slate-50 dark:border-gray-800">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{session.user.name}</p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 truncate">{session.user.email}</p>
                </div>
                <div className="py-2">
                  <Link href="/dashboard" className="block px-4 py-2 text-sm text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors">My Courses</Link>
                  <Link href="/profile" className="block px-4 py-2 text-sm text-slate-700 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800 transition-colors">Profile</Link>
                  <div className="h-px w-full bg-slate-100 dark:bg-gray-800 my-1"></div>
                  <button onClick={() => signOut()} className="w-full text-left block px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">Logout</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex gap-2 items-center">
              <Link href="/login" className="text-sm font-bold text-slate-700 dark:text-gray-300 hover:text-[#fb8c00] transition-colors px-2">
                Login
              </Link>
              <Link href="/signup" className="text-sm font-bold text-white bg-[#325243] hover:bg-[#233a30] transition-all px-4 py-2 rounded-full flex items-center justify-center shadow-sm">
                Sign Up
              </Link>
            </div>
          )}

        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="flex md:hidden items-center gap-4">
        <button onClick={toggleDarkMode} className="p-1 rounded-full text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors">
          {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
        </button>

        <button onClick={() => setMenuOpen(!menuOpen)} className="text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-b border-slate-100 dark:border-gray-800 shadow-lg md:hidden flex flex-col pt-2 pb-6 px-4 gap-2">

          {/* Mobile Search */}
          <div className="relative mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>

          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-semibold flex items-center gap-3 transition-colors ${isActive
                  ? "bg-[#325243]/10 text-[#325243] dark:bg-[#4ecdc4]/10 dark:text-[#4ecdc4]"
                  : "text-slate-600 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800"
                  }`}
              >
                <link.icon size={18} />
                {link.name}
              </Link>
            );
          })}

          <div className="h-px bg-slate-100 dark:bg-gray-800 my-2 mx-2"></div>

          <div className="flex justify-around py-2 text-slate-600 dark:text-gray-300">
            {session ? (
              <>
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="flex flex-col items-center gap-1 cursor-pointer hover:text-[#325243]">
                  <LayoutDashboard size={20} />
                  <span className="text-[10px]">Dashboard</span>
                </Link>
                <Link href="/profile" onClick={() => setMenuOpen(false)} className="flex flex-col items-center gap-1 cursor-pointer hover:text-[#fb8c00]">
                  <User size={20} />
                  <span className="text-[10px]">Profile</span>
                </Link>
                <button onClick={() => { signOut(); setMenuOpen(false); }} className="flex flex-col items-center gap-1 cursor-pointer hover:text-red-500">
                  <X size={20} />
                  <span className="text-[10px]">Logout</span>
                </button>
              </>
            ) : (
              <div className="flex w-full justify-center gap-4 px-4">
                 <Link href="/login" onClick={() => setMenuOpen(false)} className="px-6 py-2 border border-slate-200 dark:border-gray-700 rounded-lg text-sm font-bold text-slate-700 dark:text-gray-300 flex-1 text-center">Login</Link>
                 <Link href="/signup" onClick={() => setMenuOpen(false)} className="px-6 py-2 bg-[#325243] text-white rounded-lg text-sm font-bold flex-1 text-center">Sign Up</Link>
              </div>
            )}
          </div>

        </div>
      )}
    </nav>
  );
}