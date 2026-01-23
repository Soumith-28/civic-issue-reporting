import React, { useState, useEffect } from 'react';
import { User, Menu, X } from 'lucide-react';

export default function CivicPulseNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Optional: close mobile menu when user clicks a link
  const handleLinkClick = (link) => {
    setActiveLink(link);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
        style={{ height: '64px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          {/* Left: Logo + Name */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-gray-900 text-lg">CivicPulse</div>
              <div className="text-xs text-gray-500 -mt-1">Citizen Issues. Public Action.</div>
            </div>
          </div>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleLinkClick('home')}
              className={`text-sm font-medium transition-colors ${
                activeLink === 'home'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleLinkClick('report')}
              className={`text-sm font-medium transition-colors ${
                activeLink === 'report'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Report Issue
            </button>
            <button
              onClick={() => handleLinkClick('dashboard')}
              className={`text-sm font-medium transition-colors ${
                activeLink === 'dashboard'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Dashboard
            </button>
          </div>

          {/* Right: User Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 md:gap-6">
            <span className="hidden sm:inline-flex text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              Guest Mode
            </span>

            <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
              <User className="w-5 h-5 text-gray-600" />
            </button>

            {/* Hamburger button - visible only on mobile/tablet */}
            <button
              className="md:hidden text-gray-700 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay / Dropdown */}
      <div
        className={`md:hidden fixed inset-x-0 top-[64px] bg-white shadow-lg transition-all duration-300 ease-in-out overflow-hidden z-40 ${
          mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-6 space-y-5">
          <button
            onClick={() => handleLinkClick('home')}
            className={`block w-full text-left text-base font-medium py-2 px-4 rounded-lg transition-colors ${
              activeLink === 'home'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleLinkClick('report')}
            className={`block w-full text-left text-base font-medium py-2 px-4 rounded-lg transition-colors ${
              activeLink === 'report'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Report Issue
          </button>

          <button
            onClick={() => handleLinkClick('dashboard')}
            className={`block w-full text-left text-base font-medium py-2 px-4 rounded-lg transition-colors ${
              activeLink === 'dashboard'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Dashboard
          </button>

          {/* Guest mode notice in mobile menu */}
          <div className="pt-4 border-t border-gray-200">
            <span className="inline-flex text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              Guest Mode
            </span>
          </div>
        </div>
      </div>

      {/* Just for demo spacing — remove in real app or adjust */}
      <div className="min-h-screen bg-gray-50 pt-16">
        {/* Your page content goes here */}
      </div>
    </>
  );
}