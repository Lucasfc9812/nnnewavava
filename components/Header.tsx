"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
            Guap Store
          </span>
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Buscar produto..."
              className="w-full rounded-full bg-white/10 border border-white/10 py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-white placeholder:text-gray-400"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/login" className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
            <User className="h-5 w-5" />
            <span>Entrar</span>
          </Link>
          <Link href="/cart" className="relative text-gray-300 hover:text-white transition-colors">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[10px] font-bold text-black">
              0
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black p-4">
          <div className="flex flex-col gap-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar produto..."
                className="w-full rounded-full bg-white/10 border border-white/10 py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="h-4 w-4" />
              </button>
            </div>
            <Link href="/login" className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white">
              <User className="h-5 w-5" />
              <span>Entrar</span>
            </Link>
            <Link href="/cart" className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white">
              <ShoppingCart className="h-5 w-5" />
              <span>Carrinho (0)</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
