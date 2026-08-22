"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { User, LogOut, ChevronDown } from "lucide-react";
import { adminSidebarItems } from "@/config/menu";
import ConfirmationModal from "@/components/common/ConfirmationModal";

export default function AdminHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const activeItem = adminSidebarItems.find((item) => 
    pathname === item.href || pathname.startsWith(item.href + "/")
  ) || {
    label: "Admin Workspace",
    description: "Overview and actions",
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    console.log("User logged out successfully");
    setIsLogoutModalOpen(false);
    setIsDropdownOpen(false);
    router.push("/login");
  };

  return (
    <>
      <header 
        className="
          sticky 
          top-0 
          z-30 
          flex 
          h-20 
          items-center 
          justify-between 
          border-b 
          border-brand-border/40 
          bg-brand-white 
          pl-16 
          pr-6 
          shadow-sm 
          transition-all 
          duration-200
          lg:pl-6
        "
      >
        <div className="flex flex-col">
          <h1 className="text-[15px] font-semibold tracking-wide text-brand-green-dark">
            {activeItem.label}
          </h1>
          <span className="text-[11px] font-medium text-brand-muted-green">
            {activeItem.description}
          </span>
        </div>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="
              flex 
              items-center 
              gap-2.5 
              rounded-xl 
              pl-2.5
              pr-4 
              py-1.5 
              text-[13px] 
              font-semibold 
              text-brand-green-dark 
              transition-all 
              duration-200 
              active:scale-98
            "
            aria-expanded={isDropdownOpen}
            aria-haspopup="true"
          >
            <div
              className="
                flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-brand-green
                text-xs
                font-bold
                text-brand-white
              "
            >
              A
            </div>

            <span>Admin User</span>
            <ChevronDown 
              className={`
                h-4 
                w-4 
                text-brand-muted-green 
                transition-transform 
                duration-200 
                ${isDropdownOpen ? "rotate-180" : ""}
              `}
            />
          </button>
          {isDropdownOpen && (
            <div
              className="
                absolute 
                right-0 
                mt-2 
                w-52 
                origin-top-right 
                rounded-2xl 
                border 
                border-brand-border/40 
                bg-brand-white 
                p-2 
                shadow-xl 
                ring-1 
                ring-black/5 
                transition-all 
                duration-150
                animate-in
                fade-in
                slide-in-from-top-2
              "
              role="menu"
              aria-orientation="vertical"
            >
              <div className="px-3 py-2 border-b border-brand-border/20 mb-1">
                <p className="text-[12px]  text-brand-green-dark truncate">
                  admin@store.com
                </p>
              </div>

              <Link
                href="/admin/admin-settings"
                onClick={() => setIsDropdownOpen(false)}
                className="
                  flex 
                  w-full 
                  items-center 
                  gap-2.5 
                  rounded-xl 
                  px-3 
                  py-2.5 
                  text-[13px] 
                  font-medium 
                  text-brand-green-dark 
                  transition-colors 
                  duration-150 
                  hover:bg-brand-beige/50
                "
                role="menuitem"
              >
                <User className="h-4.5 w-4.5 text-brand-muted-green" />
                <span>Profile Settings</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setIsLogoutModalOpen(true);
                  setIsDropdownOpen(false);
                }}
                className="
                  flex 
                  w-full 
                  items-center 
                  gap-2.5 
                  rounded-xl 
                  px-3 
                  py-2.5 
                  text-[13px] 
                  font-medium 
                  text-red-600 
                  transition-colors 
                  duration-150 
                  hover:bg-red-50/70
                "
                role="menuitem"
              >
                <LogOut className="h-4.5 w-4.5 text-red-600" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Logout Confirmation Modal */}
      <ConfirmationModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
        onConfirm={handleLogout} 
        title="Confirm Log Out"
        message="Are you sure you want to log out of the Admin Panel? You will need to re-verify your identity to access these resources."
        confirmText="Yes, Log Out"
        cancelText="Cancel"
        type="danger"
      />
    </>
  );
}
