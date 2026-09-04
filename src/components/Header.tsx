"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  return <HeaderBar key={pathname} pathname={pathname} />;
}

function HeaderBar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [plavani, setPlavani] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setPlavani(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const items = nav.filter((item) => item.href !== "/" && item.href !== "/prihlaska");

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="shrink-0" aria-label={site.name}>
          <Image
            src="/images/logo.png"
            alt="Lavia"
            width={190}
            height={70}
            priority
            className="h-[46px] w-auto"
          />
        </Link>

        <nav className="desktop-nav" aria-label="Hlavní menu">
          <ul className="flex items-center gap-x-6">
            {items.map((item) => {
              if ("children" in item && item.children) {
                const active = item.children.some((c) =>
                  isCurrent(pathname, c.href),
                );
                return (
                  <li key={item.label} className="relative" ref={menuRef}>
                    <button
                      type="button"
                      className="nav-link"
                      aria-expanded={plavani}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setPlavani((v) => !v)}
                    >
                      {item.label}
                      <span aria-hidden="true">▾</span>
                    </button>
                    {plavani ? (
                      <div className="menu-panel">
                        {item.children.map((child) => (
                          <Link key={child.href} href={child.href}>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={
                      isCurrent(pathname, item.href) ? "page" : undefined
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a className="nav-link" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
            <li>
              <Link href="/prihlaska" className="btn">
                Přihláška
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "☰"}
          <span className="sr-only">Menu</span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-nav ${open ? "is-open" : ""}`}
        aria-label="Mobilní menu"
      >
        <Link href="/plavani-deti" className="sub">
          Plavání dětí
        </Link>
        <Link href="/plavani-dospelych" className="sub">
          Plavání pro dospělé
        </Link>
        <Link href="/blog">Blog</Link>
        <Link href="/nazory-klientu">Názory klientů</Link>
        <Link href="/kurzovne">Kurzovné</Link>
        <Link href="/rozvrh-hodin">Rozvrh hodin</Link>
        <Link href="/kontakt">Kontakt</Link>
        <a href={site.phoneHref}>{site.phone}</a>
        <Link href="/prihlaska" className="btn">
          Přihláška
        </Link>
      </nav>
    </header>
  );
}
