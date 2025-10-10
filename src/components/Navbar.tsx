"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 text-gray-900 shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold hover:text-gray-700 transition-colors">
          Anurag Shukla
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-8">
          <li>
            <Link 
              href="#about" 
              className="font-medium hover:text-blue-600 transition-colors py-2"
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              href="#projects" 
              className="font-medium hover:text-blue-600 transition-colors py-2"
            >
              Projects
            </Link>
          </li>
          <li>
            <Link 
              href="#contact" 
              className="font-medium hover:text-blue-600 transition-colors py-2"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-6 flex flex-col justify-center space-y-1">
            <div className={`w-6 h-0.5 bg-gray-900 transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-gray-900 transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-gray-900 transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
          </div>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden bg-white border-t border-gray-200 transition-all duration-300 ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-6 py-4 space-y-4">
          <Link 
            href="#about" 
            className="block font-medium hover:text-blue-600 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            About 
          </Link>
          
          <Link 
            href="#projects" 
            className="block font-medium hover:text-blue-600 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Projects 
          </Link>
          <Link 
            href="#contact" 
            className="block font-medium hover:text-blue-600 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}