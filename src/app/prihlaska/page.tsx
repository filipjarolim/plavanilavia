import { PrihlaskaForm } from "@/components/PrihlaskaForm";
import { PageFrame } from "@/components/PageFrame";
import { season } from "@/content/season";
import { metadataFor } from "@/lib/seo";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata = metadataFor("prihlaska");

export default function Page() {
  return (
    <PageFrame title="Přihláška" path="/prihlaska/">
      <p>
        Rezervace místa je potvrzena po vyplnění přihlášky a zaplacení zálohy{" "}
        {season.depositKc.toLocaleString("cs-CZ")} Kč na účet {season.account}.{" "}
        {season.accountNote} Doplatek do {season.depositDue}.
      </p>
      <p>
        Termíny a volná místa jsou v{" "}
        <Link href="/rozvrh-hodin">rozvrhu hodin</Link>. Pravidla školy najdete{" "}
        <Link href="/pravidla">zde</Link>.
      </p>
      <PrihlaskaForm />
      <p>
        Údaje z přihlášky posíláme e-mailem škole, neukládáme je do databáze.
      </p>
      <p>
        Kdyby odeslání nefungovalo, napište na{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </PageFrame>
  );
}
