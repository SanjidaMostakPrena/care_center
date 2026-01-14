import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white mt-10">
      <div className="max-w-7xl mx-auto px-5 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Brand & Description */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Care.xyz</h2>
          <p className="text-gray-200">
            Trusted care services for children, elderly, and special care at home.
            Making caregiving easy, secure, and accessible.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gray-300 transition-colors">Services</Link>
            </li>
            <li>
              <Link href="/my-bookings" className="hover:text-gray-300 transition-colors">My Bookings</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-300 transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Social Media & Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-2">Connect with us</h3>
          <div className="flex space-x-4 mb-4">
            {/* Facebook */}
            <a href="#" className="hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12v-9.294H9.294V12H12v-2.118c0-2.69 1.638-4.158 4.025-4.158 1.14 0 2.12.084 2.405.122v2.79h-1.647c-1.292 0-1.542.616-1.542 1.518V12h3.083l-.403 2.706h-2.68V24h5.257C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0z"/>
              </svg>
            </a>

            {/* Twitter */}
            <a href="#" className="hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557a9.816 9.816 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.916 4.916 0 00-8.38 4.482A13.944 13.944 0 011.671 3.149a4.916 4.916 0 001.523 6.555 4.897 4.897 0 01-2.228-.616v.06a4.915 4.915 0 003.946 4.827 4.903 4.903 0 01-2.224.084 4.917 4.917 0 004.59 3.417A9.867 9.867 0 010 19.54a13.905 13.905 0 007.548 2.212c9.057 0 14.01-7.503 14.01-14.01 0-.213-.005-.425-.014-.636A10.025 10.025 0 0024 4.557z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a href="#" className="hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.849.07 1.366.062 2.633.344 3.608 1.32.975.975 1.257 2.242 1.319 3.608.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.849c-.062 1.366-.344 2.633-1.319 3.608-.975.975-2.242 1.257-3.608 1.319-1.265.058-1.645.07-4.849.07s-3.584-.012-4.849-.07c-1.366-.062-2.633-.344-3.608-1.319-.975-.975-1.257-2.242-1.319-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.849c.062-1.366.344-2.633 1.319-3.608C4.527 2.507 5.794 2.225 7.16 2.163 8.425 2.105 8.805 2.163 12 2.163zm0-2.163C8.741 0 8.332.012 7.052.07 5.771.127 4.62.355 3.675 1.3 2.73 2.245 2.502 3.396 2.445 4.677.012 8.332 0 8.741 0 12s.012 3.668.07 4.948c.057 1.281.285 2.432 1.23 3.377.945.945 2.096 1.173 3.377 1.23 1.28.058 1.689.07 4.948.07s3.668-.012 4.948-.07c1.281-.057 2.432-.285 3.377-1.23.945-.945 1.173-2.096 1.23-3.377.058-1.28.07-1.689.07-4.948s-.012-3.668-.07-4.948c-.057-1.281-.285-2.432-1.23-3.377-.945-.945-2.096-1.173-3.377-1.23C15.668.012 15.259 0 12 0z"/>
                <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998z"/>
                <circle cx="18.406" cy="5.594" r="1.44"/>
              </svg>
            </a>
          </div>

          <div className="text-gray-200 text-sm">
            <p>Contact: info@care.xyz | +880 123 456 789</p>
          </div>

        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-blue-500 mt-6 py-4 text-center text-gray-200 text-sm">
        &copy; {new Date().getFullYear()} Care.xyz. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
