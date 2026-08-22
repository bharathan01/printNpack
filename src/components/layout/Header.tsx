"use client";

import { menuItems } from "@/config/menu";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full  bg-background">
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center px-6 lg:px-10">
        <Link href="/" className="relative z-10 flex shrink-0 items-center">
          <div className="relative ">
            {/* <Image
              src="/images/logo-placeholder.png"
              alt="LuxePack"
              fill
              className="object-contain object-left"
            /> */}
            <h2
              className="
              text-brand-green
                // text-[34px]
                font-bold
              "
            >
              LuxePack
            </h2>
          </div>
        </Link>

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
                duration-200
              "
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="ml-auto flex items-center gap-5">
          {/* Login */}
          <Link
            href="/login"
            className="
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
            className="relative flex h-9 w-9 items-center justify-center"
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
        </div>
      </div>
    </header>
  );
}
