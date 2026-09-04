import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { SideNav } from "@/components/SideNav";
import Link from "next/link";

export function PageFrame({
  title,
  path,
  children,
}: {
  title: string;
  path: string;
  children: React.ReactNode;
}) {
  const crumbs = [
    { name: "Lavia", path: "/" },
    { name: title, path },
  ];

  return (
    <div className="page-shell">
      <BreadcrumbJsonLd items={crumbs} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Drobečková navigace">
          <Link href="/">Lavia</Link>
          <span aria-hidden="true"> / </span>
          <span>{title}</span>
        </nav>
        <h1 className="page-title">{title}</h1>
        <SideNav />
        <article className="prose-lavia reading">{children}</article>
      </div>
    </div>
  );
}
