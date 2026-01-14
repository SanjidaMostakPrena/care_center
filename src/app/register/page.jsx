"use client";

import React, { useState } from "react";
import Link from "next/link";

const Register = () => {
  const [nid, setNid] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    // Password Validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setErrors(
        "Password must be at least 6 characters, include 1 uppercase and 1 lowercase letter"
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrors("Passwords do not match");
      return;
    }

    // TODO: Add Firebase/Auth registration logic
    console.log({ nid, name, email, contact, password });
    setErrors("");

    alert("Registered successfully! Redirecting to booking page...");
  };

  const handleGoogleRegister = () => {
    // TODO: Add Firebase/Auth Google OAuth
    alert("Google Registration clicked!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Create an Account</h2>

        {errors && <p className="text-red-500 mb-3">{errors}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          {/* NID */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">NID No</label>
            <input
              type="text"
              required
              value={nid}
              onChange={(e) => setNid(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter your NID"
            />
          </div>

          {/* Full Name */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          {/* Contact */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Contact</label>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter contact number"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Confirm Password</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Confirm password"
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors font-semibold"
          >
            Register
          </button>

          {/* Google Register Button */}
          <button
            type="button"
            onClick={handleGoogleRegister}
            className="w-full py-2 border border-gray-300 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-50 transition-colors mt-2"
          >
            {/* Google Icon */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M21.35 11.1h-9.34v2.92h5.36c-.24 1.38-1.53 4.05-5.36 4.05-3.23 0-5.88-2.68-5.88-6s2.65-6 5.88-6c1.84 0 3.07.78 3.77 1.44l2.57-2.48C18.15 2.33 16.27 1.5 13.88 1.5 8.91 1.5 5 5.42 5 10.4s3.91 8.9 8.88 8.9c5.11 0 8.46-3.58 8.46-8.62 0-.58-.06-1-.09-1.58z"
                fill="#EA4335"
              />
            </svg>
            <span>Register with Google</span>
          </button>

          {/* Login Link */}
          <p className="text-center text-gray-600 mt-3">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 font-medium hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
