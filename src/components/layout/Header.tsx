"use client";

import { menuItems } from "@/config/menu";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Disable scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="w-full bg-background relative z-50">
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="relative z-10 flex shrink-0 items-center">
          <div className="relative">
            <h2 className="text-brand-green font-bold text-xl md:text-2xl">
              Brand Name
            </h2>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                relative
                whitespace-nowrap
                body-sm
                text-foreground
                transition-colors
                duration-200
                hover:text-brand-green
                group
              "
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-brand-green transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4 md:gap-5">
          {/* Login (Desktop) */}
          <Link
            href="/login"
            className="
              hidden
              md:inline-flex
              rounded-full
              border
              border-foreground
              px-5
              py-2
              body-xs-medium
              text-foreground
              transition-all
              duration-200
              hover:bg-foreground
              hover:text-background
            "
          >
            Login
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-9 w-9 items-center justify-center hover:text-brand-green transition-colors duration-200"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-foreground"
            >
              <path
                d="M3 4H5L7.4 15.2C7.63 16.26 8.57 17 9.65 17H17.4C18.43 17 19.34 16.32 19.63 15.33L21 10H6.25"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="20" r="1.3" fill="currentColor" />
              <circle cx="18" cy="20" r="1.3" fill="currentColor" />
            </svg>

            {/* Cart count */}
            <span
              className="
                absolute
                -right-0.5
                -top-0.5
                flex
                h-3.5
                min-w-3.5
                items-center
                justify-center
                rounded-full
                bg-foreground
                px-1
                text-[8px]
                font-medium
                text-background
              "
            >
              0
            </span>
          </Link>

          {/* Hamburger Button (Mobile) */}
          <button
            onClick={() => setIsOpen(true)}
            className="flex h-9 w-9 items-center justify-center text-foreground hover:text-brand-green md:hidden transition-colors duration-200 focus:outline-none"
            aria-label="Open menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 6H20M4 12H20M4 18H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-background/98 backdrop-blur-md transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {/* Mobile Overlay Header */}
        <div className="relative z-10 flex h-[72px] shrink-0 items-center justify-between px-6">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="relative z-10 flex shrink-0 items-center"
          >
            <h2 className="text-brand-green font-bold text-xl">VoltCraft</h2>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 hover:text-brand-green transition-all duration-200 focus:outline-none"
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Links - Vertically and Horizontally Centered */}
        <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6 pb-[72px]">
          <nav className="flex flex-col items-center gap-8">
            {menuItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                style={{
                  transitionDelay: isOpen ? `${idx * 75}ms` : "0ms",
                }}
                className={`group relative text-3xl font-semibold text-foreground transition-all duration-300 hover:text-brand-green ${
                  isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {item.label}
                <span className="absolute -bottom-2 left-1/2 h-[3px] w-0 -translate-x-1/2 bg-brand-green transition-all duration-300 group-hover:w-8" />
              </Link>
            ))}
          </nav>

          {/* Action inside mobile menu */}
          <div
            style={{
              transitionDelay: isOpen ? `${menuItems.length * 75}ms` : "0ms",
            }}
            className={`transition-all duration-300 ${
              isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="mt-6 inline-flex rounded-full border border-foreground bg-foreground px-10 py-3.5 text-lg font-medium text-background hover:bg-background hover:text-foreground transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

