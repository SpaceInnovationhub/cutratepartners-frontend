"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-red-600 text-white">
        <div className="max-w-7xl mx-auto h-11 px-6 flex items-center justify-between text-sm">

          <span className="font-medium">
            Africa&apos;s Digital Supply Chain Platform
          </span>

          <div className="hidden md:flex items-center gap-6">

            <span className="cursor-pointer hover:text-zinc-200">
              EN
            </span>

            <span className="cursor-pointer hover:text-zinc-200">
              FR
            </span>

            <Link href="/about" className="hover:text-zinc-200">
              About
            </Link>

            <Link href="/contact" className="hover:text-zinc-200">
              Contact
            </Link>

          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur border-b border-zinc-800">

        <div className="max-w-7xl mx-auto px-6">

          <div className="h-24 flex items-center justify-between">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-red-600 flex items-center justify-center text-white font-black text-lg">
                CP
              </div>

              <div>

                <h1 className="text-white text-2xl font-black tracking-wide leading-none">
                  CUTRATE PARTNERS
                </h1>

                <p className="text-zinc-400 text-sm">
                  Digital Supply Chain Platform
                </p>

              </div>

            </Link>

            {/* Desktop Navigation */}

            <nav className="hidden xl:flex items-center gap-8">

              <Link
                href="/marketplace"
                className="text-white hover:text-red-500 transition"
              >
                Marketplace
              </Link>

              <Link
                href="/manufacturers"
                className="text-white hover:text-red-500 transition"
              >
                Manufacturers
              </Link>

              <Link
                href="/rfq"
                className="text-white hover:text-red-500 transition"
              >
                Request Quotes
              </Link>

              {/* Solutions */}

              <div
                className="relative"
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
              >

                <button className="flex items-center gap-1 text-white hover:text-red-500 transition">

                  Solutions

                  <ChevronDown size={16} />

                </button>

                {solutionsOpen && (

                  <div className="absolute top-10 left-0 w-64 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden">

                    <Link
                      href="/procurement"
                      className="block px-5 py-3 hover:bg-zinc-800"
                    >
                      Procurement
                    </Link>

                    <Link
                      href="/group-buying"
                      className="block px-5 py-3 hover:bg-zinc-800"
                    >
                      Group Buying
                    </Link>

                    <Link
                      href="/logistics"
                      className="block px-5 py-3 hover:bg-zinc-800"
                    >
                      Logistics
                    </Link>

                    <Link
                      href="/distributors"
                      className="block px-5 py-3 hover:bg-zinc-800"
                    >
                      Distributors
                    </Link>

                    <Link
                      href="/investors"
                      className="block px-5 py-3 hover:bg-zinc-800"
                    >
                      Investors
                    </Link>

                  </div>

                )}

              </div>

              <Link
                href="/about"
                className="text-white hover:text-red-500 transition"
              >
                About
              </Link>

              <Link
                href="/contact"
                className="text-white hover:text-red-500 transition"
              >
                Contact
              </Link>

            </nav>

            {/* Right Side */}

            <div className="hidden xl:flex items-center gap-4">

              <Link href="/login">

                <button className="border border-zinc-700 hover:border-red-600 hover:text-red-500 transition px-6 py-3 rounded-lg text-white">

                  Login

                </button>

              </Link>

              <Link href="/register">

                <button className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-lg text-white font-semibold">

                  Register Free

                </button>

              </Link>

            </div>

            {/* Mobile Menu */}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden text-white"
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>

          </div>

        </div>

        {/* Mobile Navigation */}

        {mobileOpen && (

          <div className="xl:hidden bg-zinc-950 border-t border-zinc-800">

            <div className="flex flex-col">

              <Link href="/marketplace" className="px-6 py-4">
                Marketplace
              </Link>

              <Link href="/manufacturers" className="px-6 py-4">
                Manufacturers
              </Link>

              <Link href="/rfq" className="px-6 py-4">
                Request Quotes
              </Link>

              <Link href="/procurement" className="px-6 py-4">
                Procurement
              </Link>

              <Link href="/group-buying" className="px-6 py-4">
                Group Buying
              </Link>

              <Link href="/logistics" className="px-6 py-4">
                Logistics
              </Link>

              <Link href="/distributors" className="px-6 py-4">
                Distributors
              </Link>

              <Link href="/investors" className="px-6 py-4">
                Investors
              </Link>

              <Link href="/about" className="px-6 py-4">
                About
              </Link>

              <Link href="/contact" className="px-6 py-4">
                Contact
              </Link>

              <div className="flex flex-col gap-3 p-6">

                <Link href="/login">

                  <button className="w-full border border-zinc-700 py-3 rounded-lg">

                    Login

                  </button>

                </Link>

                <Link href="/register">

                  <button className="w-full bg-red-600 py-3 rounded-lg">

                    Register Free

                  </button>

                </Link>

              </div>

            </div>

          </div>

        )}

      </header>
    </>
  );
}