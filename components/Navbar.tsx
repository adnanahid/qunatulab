"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Atom, Menu, X, User, LogOut, PlusCircle, Settings, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const { user, logout, loginWithGoogle } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Atom className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-slate-900 tracking-tight">QuantuLab</span>
          </Link>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/items" className="text-sm font-medium text-slate-600 hover:text-blue-600">Explore</Link>
            <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-blue-600">About</Link>
            <Link href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600">Research</Link>
          </div>

          {/* Auth Section */}
          <div className="flex items-center">
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 rounded-full bg-slate-100 p-1 pr-3 hover:bg-slate-200 transition-all"
                >
                  <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white overflow-hidden">
                    {user.photoURL ? <img src={user.photoURL} alt="pfp" /> : <User size={18} />}
                  </div>
                  <span className="text-sm font-medium text-slate-700">{user.displayName?.split(' ')[0]}</span>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border bg-white shadow-lg py-1 z-50">
                    <Link href="/items/add" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <PlusCircle size={16} /> Add Product
                    </Link>
                    <Link href="/items/manage" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <LayoutDashboard size={16} /> Manage
                    </Link>
                    <button onClick={logout} className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={loginWithGoogle}
                className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}