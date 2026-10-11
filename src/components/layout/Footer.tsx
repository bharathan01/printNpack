import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight, CrossIcon } from "lucide-react";
import { FooterContactItem } from "../ui/FooterContactItem";
import {
  productsColumnOne,
  productsColumnTwo,
  quickLinks,
} from "@/constants/data/footer";
import { SocialButton } from "../ui/SocialButton";

export default function Footer() {
  return (
    <footer className="w-full  px-3 pt-10 sm:px-5 ">
      <div
        className="
          mx-auto
          w-full
          rounded-t-[40px]
          bg-brand-green
          px-6
          py-12
          sm:px-10
          lg:px-14
          lg:py-16
        "
      >
        <div
          className="
            grid
            gap-12
            lg:grid-cols-[1.1fr_1fr_0.8fr_2fr]
            xl:gap-16
          "
        >
          {/* Brand */}
          <div>
            {/* Logo */}
            <Link
              href="/"
              className="
                text-[34px]
                font-bold
                tracking-tight
                text-brand-beige
              "
            >
              VoltCraft
            </Link>

            <p
              className="
                mt-5
                max-w-[250px]
                body-lg
                text-brand-white-muted
              "
            >
              Premium electrical supplies and equipment engineered for performance and safety.
            </p>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <SocialButton href="#" label="Facebook">
                <CrossIcon size={18} />
              </SocialButton>

              <SocialButton href="#" label="Instagram">
                <CrossIcon size={18} />
              </SocialButton>

              <SocialButton href="#" label="LinkedIn">
                <CrossIcon size={18} />
              </SocialButton>
            </div>

            {/* Brochure */}
            <Link
              href="/contact-us"
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-brand-beige
                px-5
                py-3
                text-[14px]
                font-medium
                text-brand-green-dark
                transition-all
                duration-300
                hover:scale-[1.02]
              "
            >
              Get a quote
              <span
                className="
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  rounded-full
                  bg-brand-green
                  text-brand-beige
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              >
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </div>

          {/* Contact */}
          <div className="space-y-7">
            <FooterContactItem
              icon={<Mail size={19} />}
              text="enquiry@voltcraft.com"
            />

            <FooterContactItem
              icon={<Phone size={19} />}
              text="+91 98765 43210"
            />

            <FooterContactItem
              icon={<MapPin size={19} />}
              text="Your business address, city, state and postal code."
            />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="body-md-medium text-brand-beige">Quick Links</h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="
                      body-md
                      text-brand-white-muted
                      transition-colors
                      hover:text-brand-beige
                    "
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="body-md-medium text-brand-beige">Our Products</h3>

            <div
              className="
                mt-6
                grid
                gap-8
                sm:grid-cols-2
              "
            >
              <ul className="space-y-4">
                {productsColumnOne.map((product) => (
                  <li key={product}>
                    <Link
                      href="/products"
                      className="
                        body-md
                        text-brand-white-muted
                        transition-colors
                        hover:text-brand-beige
                      "
                    >
                      {product}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="space-y-4">
                {productsColumnTwo.map((product) => (
                  <li key={product}>
                    <Link
                      href="/products"
                      className="
                        body-md
                        text-brand-white-muted
                        transition-colors
                        hover:text-brand-beige
                      "
                    >
                      {product}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            mt-12
            border-t
            border-brand-beige/20
            pt-6
            text-center
            caption
            text-brand-white-muted
            sm:text-left
          "
        >
          © {new Date().getFullYear()} VoltCraft. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
