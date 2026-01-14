"use client";

import React, { useState } from "react";
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu toggle
  const [isServicesOpen, setIsServicesOpen] = useState(false); // services dropdown toggle

  // Placeholder auth logic
  const isLoggedIn = false;
  const userName = "John Doe";

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <span className="text-2xl font-bold text-blue-600 hover:text-blue-500 transition-colors">Care.xyz</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
                className="hover:text-blue-600 transition-colors flex items-center space-x-1"
              >
                <span>Services</span>
                <svg className="w-4 h-4 mt-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isServicesOpen && (
                <div
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                  className="absolute mt-2 bg-white shadow-lg rounded-md py-2 w-48"
                >
                  <Link href="/services/baby-care" className="block px-4 py-2 hover:bg-blue-50">Baby Care</Link>
                  <Link href="/services/elderly-care" className="block px-4 py-2 hover:bg-blue-50">Elderly Care</Link>
                  <Link href="/services/sick-care" className="block px-4 py-2 hover:bg-blue-50">Sick People Care</Link>
                </div>
              )}
            </div>

            {isLoggedIn && (
              <Link href="/my-bookings" className="hover:text-blue-600 transition-colors">My Bookings</Link>
            )}

            {!isLoggedIn ? (
              <>
                <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors">Login</Link>
                <Link href="/register" className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors">Register</Link>
              </>
            ) : (
              <span className="text-gray-800">Hi, {userName}</span>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none text-2xl"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-5 pt-2 pb-4 space-y-2 bg-white shadow-md">
          <Link href="/" className="block px-2 py-1 hover:bg-blue-50 rounded">Home</Link>
          
          {/* Mobile Services Dropdown */}
          <div>
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="w-full text-left px-2 py-1 hover:bg-blue-50 rounded flex justify-between items-center"
            >
              Services
              <span>{isServicesOpen ? "▲" : "▼"}</span>
            </button>
            {isServicesOpen && (
              <div className="pl-4 mt-1 space-y-1">
                <Link href="/services/baby-care" className="block px-2 py-1 hover:bg-blue-50 rounded">Baby Care</Link>
                <Link href="/services/elderly-care" className="block px-2 py-1 hover:bg-blue-50 rounded">Elderly Care</Link>
                <Link href="/services/sick-care" className="block px-2 py-1 hover:bg-blue-50 rounded">Sick People Care</Link>
              </div>
            )}
          </div>

          {isLoggedIn && (
            <Link href="/my-bookings" className="block px-2 py-1 hover:bg-blue-50 rounded">My Bookings</Link>
          )}
          {!isLoggedIn ? (
            <>
              <Link href="/login" className="block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors">Login</Link>
              <Link href="/register" className="block px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors">Register</Link>
            </>
          ) : (
            <span className="block px-2 py-1 text-gray-800">Hi, {userName}</span>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
