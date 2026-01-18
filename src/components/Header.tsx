import React from 'react';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';
export function Header() {
  return <header className="fixed top-0 left-0 right-0 z-40 bg-white/70 backdrop-blur-md border-b border-white/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white font-bold text-lg">
            A
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-blue-dark">
            AERO<span className="font-light">STRIDE</span>
          </span>
        </div>

        {/* Desktop Nav - Hidden on mobile for simplicity in this demo */}
        <nav className="hidden md:flex items-center gap-8 text-brand-blue-deep font-medium text-sm">
          <a href="#" className="hover:text-brand-red-bright transition-colors">
            Running
          </a>
          <a href="#" className="hover:text-brand-red-bright transition-colors">
            Training
          </a>
          <a href="#" className="hover:text-brand-red-bright transition-colors">
            Lifestyle
          </a>
          <a href="#" className="hover:text-brand-red-bright transition-colors">
            Sale
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button className="text-brand-blue-deep hover:text-brand-red-bright transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-brand-blue-deep hover:text-brand-red-bright transition-colors hidden sm:block">
            <User className="w-5 h-5" />
          </button>
          <button className="text-brand-blue-deep hover:text-brand-red-bright transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-red-bright rounded-full border-2 border-white"></span>
          </button>
          <button className="md:hidden text-brand-blue-deep">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>;
}