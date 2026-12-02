"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/meetings", label: "All Meetings" },
    { href: "/meetings/current", label: "Current Meeting" },
  ];

  return (
    <div className="flex flex-wrap gap-6">
      {links.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href === "/meetings" &&
            pathname.startsWith("/meetings/") &&
            pathname !== "/meetings/current");

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-semibold transition-colors ${
              isActive
                ? "border-b-2 border-blue-700 text-blue-700"
                : "text-gray-600 hover:text-blue-700"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}