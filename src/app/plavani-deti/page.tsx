import { PageFrame } from "@/components/PageFrame";
import { metadataFor } from "@/lib/seo";
import Link from "next/link";

export const metadata = metadataFor("plavani-deti");

export default function Page() {
  return (
    <PageFrame title="Plavání pro děti v Brně" path="/plavani-deti/">
      <p>
        Výuka v naší plavecké škole je vedena hravou formou, počítáme s různou
        pokročilostí i začátečníky každého věku. Naším cílem je naučit děti
        správně plavat co nejdříve a předat jim radost z pohybu ve vodě. Učíme
        děti plavat technicky správně všechny 4 plavecké způsoby (znak, kraul,
        prsa, motýlek) a základům dalších vodních dovedností jako jsou potápění,
        vodní pólo, akvabely…
      </p>
      <p>
        Naše kurzy nejsou masovou záležitostí,{" "}
        <strong>pracujeme v malých skupinkách</strong> s individuálním přístupem
        ke každému dítěti tak, aby všechny děti měly{" "}
        <strong>dostatek péče i prostoru</strong> v bazénu.
      </p>
      <p>
        Dětem, které mají zájem o závodní kariéru, nabízíme kontakt na závodní
        kluby. My jsme Klub vodních radostí.
      </p>
      <p>
        Termíny a volná místa najdete v{" "}
        <Link
          href="/rozvrh-hodin"
          className="font-semibold text-[var(--pool-deep)] underline-offset-2 hover:underline"
        >
          rozvrhu hodin
        </Link>
        . Aktuální cenu v sekci{" "}
        <Link
          href="/kurzovne"
          className="font-semibold text-[var(--pool-deep)] underline-offset-2 hover:underline"
        >
          Kurzovné
        </Link>
        .
      </p>
    </PageFrame>
  );
}
