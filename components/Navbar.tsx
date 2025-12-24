"use client";
import Link from "next/link";
import { Leaf, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">
              ReTex<span className="text-emerald-600">.</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-600 hover:text-emerald-600 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/market"
              className="text-gray-600 hover:text-emerald-600 font-medium transition-colors"
            >
              Marketplace
            </Link>
            <Link
              href="/team"
              className="text-gray-600 hover:text-emerald-600 font-medium transition-colors"
            >
              Team
            </Link>
            <Link
              href="/market"
              className="bg-emerald-600 text-white px-5 py-2 rounded-full font-medium hover:bg-emerald-700 transition-all flex items-center space-x-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shop Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-4 shadow-lg">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="block text-gray-600 font-medium"
          >
            Home
          </Link>
          <Link
            href="/market"
            onClick={() => setIsOpen(false)}
            className="block text-gray-600 font-medium"
          >
            Marketplace
          </Link>
          <Link
            href="/team"
            onClick={() => setIsOpen(false)}
            className="block text-gray-600 font-medium"
          >
            Team
          </Link>
        </div>
      )}
    </nav>
  );
}
