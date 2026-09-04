import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-16">
      <h1 className="m-0 text-xl font-semibold text-[var(--ink)]">
        Stránka se nenašla
      </h1>
      <p className="mt-3 text-[#33485c]">
        Tady nic není.{" "}
        <Link
          href="/"
          className="font-semibold text-[var(--pool-deep)] underline-offset-2 hover:underline"
        >
          Zpět na úvod
        </Link>
        .
      </p>
    </div>
  );
}
