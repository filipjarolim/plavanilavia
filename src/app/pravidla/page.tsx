import { PageFrame } from "@/components/PageFrame";
import { metadataFor } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = metadataFor("pravidla");

export default function Page() {
  return (
    <PageFrame title="Pravidla" path="/pravidla/">
      <p>
        <strong>Zápis.</strong> Rezervace místa po vyplněné přihlášce a zaplacení
        kurzovného nebo zálohy. Přihlášení je závazné. Pro rozhodnutí slouží
        bezplatná zkušební lekce — v září ji z provozních důvodů nelze nabídnout.
        Děti, které už kurz navštěvují, mají přednost v dalších obdobích.
      </p>
      <p>
        Při nástupu do probíhajícího kurzu se kurzovné hradí od data rezervace, i
        když nástup odsouváte. Převedení platby do dalšího období jen pokud
        nepřítomnost přesáhne polovinu lekcí a je ohlášena předem (např.
        dlouhodobá nemoc). Jinak náhrady.
      </p>
      <p>
        <strong>Náhrady.</strong> Omluvu e-mailem na {site.email}. Účast v náhradě
        potvrďte ráno SMS na {site.phone} ve tvaru „náhrada jméno dítěte den, čas,
        skupina“. Nejvýše 4 náhrady za pololetí.
      </p>
      <p>
        <strong>Provoz.</strong> Do šaten maximálně 20 minut před začátkem a 30
        minut po konci. Před vstupem do bazénu sprcha s mýdlem. Zodpovědnost za
        dítě přebírá instruktor na začátku lekce; do té doby doprovod. Pokud u
        bazénu nikdo z trenérů není, vstup do vody je zakázán. Doprovod u bazénu
        ať je v plavkách nebo lehkém sportovním oděvu.
      </p>
    </PageFrame>
  );
}
