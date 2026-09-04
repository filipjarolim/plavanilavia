import { PageFrame } from "@/components/PageFrame";
import { season } from "@/content/season";
import { metadataFor } from "@/lib/seo";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata = metadataFor("kurzovne");

export default function Page() {
  const fee = season.feePerTermKc.toLocaleString("cs-CZ");
  const deposit = season.depositKc.toLocaleString("cs-CZ");

  return (
    <PageFrame title="Kurzovné" path="/kurzovne/">
      <p>
        <strong>Kurzovné ve školním roce {season.label}</strong>
      </p>
      <p>
        <strong>{fee} Kč za každé pololetí</strong>
      </p>
      <p>
        Věnujte prosím pozornost také informacím o čerpání příspěvků na plavání
        níže.
      </p>
      {season.terms.map((term) => (
        <p key={term.name}>
          <strong>{term.name}</strong> od {term.from} do {term.to}
          {term.breaks.length ? (
            <>
              <br />
              Přestávky:{" "}
              {term.breaks.map((b) => `${b.dates} ${b.name}`).join("; ")}
            </>
          ) : null}
        </p>
      ))}
      <p>
        Pro zápis vyplňte{" "}
        <Link href="/prihlaska">přihlášku</Link> a zaplaťte zálohu {deposit} Kč
        na účet {season.account}. {season.accountNote} Doplatek do{" "}
        {season.depositDue}.
      </p>
      <p>
        Přehled termínů a obsazenosti je v{" "}
        <Link href="/rozvrh-hodin">rozvrhu hodin</Link>. Přihlášení je závazné.
        Pro rozhodnutí slouží bezplatná zkušební lekce — v září, kdy je
        největší zájem, ji z provozních důvodů nelze nabídnout.
      </p>
      <p>
        <strong>Náhrady.</strong> Omluvu e-mailem na {site.email}. Účast v
        náhradě potvrďte ráno SMS na {site.phone} ve tvaru „náhrada jméno dítěte
        den, čas, skupina“. Nejvýše {season.maxReplacements} náhrady za
        pololetí.
      </p>
      <p>
        <strong>Příspěvky:</strong> zdravotní pojišťovny 500–1 000 Kč ročně,
        Benefit plus (částku je nutno zvýšit o 10 %), rodičovské vouchery města
        Brna až 4 000 Kč. V seznamu organizací hledejte {site.person}, IČO{" "}
        {site.ico}.
      </p>
    </PageFrame>
  );
}
