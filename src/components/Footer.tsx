import Link from "next/link";
import { nav, sideNav, site } from "@/lib/site";

export function Footer() {
  const main = nav.filter((item) => item.href !== "/");

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>Škola</h2>
            <p className="m-0 font-medium text-[var(--ink)]">{site.name}</p>
            <p className="mt-2 mb-0">
              {site.person}
              <br />
              {site.address.street}, {site.address.zip} {site.address.city}
              <br />
              IČ {site.ico}
            </p>
            <p className="mt-3 mb-0">
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div>
            <h2>Kurzy</h2>
            {main.map((item) =>
              "children" in item && item.children ? (
                item.children.map((child) => (
                  <Link key={child.href} href={child.href}>
                    {child.label}
                  </Link>
                ))
              ) : (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ),
            )}
          </div>
          <div>
            <h2>Provoz</h2>
            {sideNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Plavání Lavia · Brno od roku {site.since}
        </p>
      </div>
    </footer>
  );
}
