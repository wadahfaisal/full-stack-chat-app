"use client";
import { navLinks } from "@/utils/navLinks";
import { Home, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MobileNavbar = () => {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard/chat")) return null;

  return (
    <div className="btm-nav btm-nav-sm mt-auto">
      <Link
        href="/dashboard"
        className={pathname === "/dashboard" ? "active" : undefined}
      >
        <Home />
        <span className="btm-nav-label">Home</span>
      </Link>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? "active" : undefined}
        >
          {link.icon} <span className="btm-nav-label">{link.name}</span>
        </Link>
      ))}
      <button>
        <LogOut />
        <span className="btm-nav-label">Logout</span>
      </button>
    </div>
  );
};

export default MobileNavbar;
