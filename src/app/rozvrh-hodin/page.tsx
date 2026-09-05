import { PageFrame } from "@/components/PageFrame";
import { season } from "@/content/season";
import { metadataFor } from "@/lib/seo";
import Link from "next/link";

export const metadata = metadataFor("rozvrh-hodin");

export default function Page() {
  return (
    <PageFrame title="Rozvrh kurzů plavání v Brně" path="/rozvrh-hodin/">
      <p>
        <strong>{season.scheduleTitle}</strong>
      </p>
      <p>
        Odpolední kurzy pro veřejnost — {season.venue}, úterý a čtvrtek. Pokud
        ve vodě zjistíme jinou pokročilost, zařazení konzultujeme. Dny, kdy
        neplaveme, jsou v{" "}
        <Link href="/organizace-pololeti">organizaci pololetí</Link>.
      </p>
      <div className="table-wrap">
        <table className="w-full border-collapse text-left text-[0.92rem] text-[var(--ink-soft)]">
          <thead>
            <tr className="border-b border-[var(--line)]">
              <th className="py-2 pr-3 font-semibold text-[var(--ink)]">
                Skupina
              </th>
              <th className="py-2 pr-3 font-semibold text-[var(--ink)]">
                Úterý
              </th>
              <th className="py-2 font-semibold text-[var(--ink)]">Čtvrtek</th>
            </tr>
          </thead>
          <tbody>
            {season.rows.map((row) => (
              <tr key={row.group} className="border-b border-[#e6eef5]">
                <td className="py-2 pr-3">{row.group}</td>
                <td className="py-2 pr-3">
                  {row.tuesday.map((t) => (
                    <span key={t} className="block">
                      {t}
                    </span>
                  ))}
                </td>
                <td className="py-2">
                  {row.thursday.map((t) => (
                    <span key={t} className="block">
                      {t}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Obsazenost se během zápisu mění. Aktuální volná místa ověřte e-mailem
        nebo v přihlášce.
      </p>
    </PageFrame>
  );
}
