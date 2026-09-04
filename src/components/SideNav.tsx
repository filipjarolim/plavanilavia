"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sideNav } from "@/lib/site";

export function SideNav() {
  const pathname = usePathname();

  return (
    <nav className="sub-nav" aria-label="Provoz školy">
      {sideNav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
