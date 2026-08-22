"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Package, 
  ShoppingBag, 
  MessageSquare, 
  Settings,
  Folder,
  FolderPlus,
  CreditCard
} from "lucide-react";

import { adminSidebarItems } from "@/config/menu";

const iconMap = {
  LayoutDashboard: LayoutDashboard,
  Users: Users,
  BarChart3: BarChart3,
  Package: Package,
  ShoppingBag: ShoppingBag,
  MessageSquare: MessageSquare,
  Settings: Settings,
  Folder: Folder,
  FolderPlus: FolderPlus,
  CreditCard: CreditCard,
};

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  // Close sidebar when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);


  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        id="admin-sidebar-toggle"
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className={`
          fixed
          left-4
          top-4
          z-50
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-lg
          transition-all
          duration-200
          lg:hidden
          ${
            isOpen
              ? "bg-brand-beige text-brand-green hover:bg-brand-beige-dark shadow-md"
              : "bg-brand-green text-brand-white hover:bg-brand-green-dark"
          }
        `}
        aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>

      {/* Mobile Backdrop */}
      <div
        className={`
          fixed
          inset-0
          z-40
          bg-brand-green-dark/60
          transition-opacity
          duration-300
          lg:hidden

          ${
            isOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="admin-sidebar"
        className={`
          fixed
          left-0
          top-0
          z-40
          flex
          h-full
          w-[260px]
          flex-col
          border-r
          border-brand-green-dark
          bg-brand-green
          transition-transform
          duration-300
          ease-in-out

          lg:translate-x-0

          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Sidebar Header */}
        <div
          className="
            flex
            h-20
            items-center
            gap-3
            border-b
            border-brand-green-dark
            pl-16
            pr-6
            lg:pl-6
          "
        >
          <span
            className="
              text-[20px]
              font-bold
              tracking-wide
              text-brand-white
            "
          >
            LuxePack
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-1">
            {adminSidebarItems.map((item) => {
              const isActive = pathname === item.href;
              const IconComponent = iconMap[item.icon as keyof typeof iconMap];

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`
                      group
                      flex
                      items-center
                      gap-3
                      rounded-lg
                      px-3
                      py-2.5
                      text-[14px]
                      font-medium
                      transition-all
                      duration-200

                      ${
                        isActive
                          ? `
                            bg-brand-white
                            text-brand-green
                            shadow-sm
                          `
                          : `
                            text-brand-white/70
                            hover:bg-brand-green-dark
                            hover:text-brand-white
                          `
                      }
                    `}
                  >
                    {IconComponent && (
                      <IconComponent className="h-5 w-5 shrink-0" />
                    )}

                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sidebar Footer - Cleaned up */}
        <div className="px-6 py-4 border-t border-brand-green-dark/30 text-center">
          <span className="text-[10px] text-brand-white/40 tracking-wider uppercase font-medium">
            LuxePack Admin
          </span>
        </div>
      </aside>
    </>
  );
}
