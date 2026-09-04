import { PageFrame } from "@/components/PageFrame";
import { metadataFor } from "@/lib/seo";

export const metadata = metadataFor("instruktori");

const instructors = [
  {
    name: "Milan Staš",
    cred: "Trenér plavání I. třídy",
    text: "Plavání Klub plávania Spišská Nová Ves do r. 2010. Rodiči ohodnocený jako Mistr treninku. Trénuje většinou kondiční skupiny starších dětí, zvládne i mateřskou školku.",
  },
  {
    name: "Viki Holá",
    cred: "Seminář Plavání hrou a technika plaveckých stylů",
    text: "Plavání PŠ Lavia 2003–2013. Kreativní, důsledná a zábavná. Učí Žabky a Delfíny.",
  },
  {
    name: "David Musil",
    cred: "Trenér plavání II. třídy",
    text: "Ploutvové plavání Čochtan klub Žďár nad Sázavou od r. 2004, několikanásobný mistr ČR, reprezentace od r. 2018. Trénuje starší děti i mateřské školy.",
  },
  {
    name: "Anna Koidlová",
    cred: "Seminář Plavání hrou a technika plaveckých stylů",
    text: "Plavání SKP Kometa. Učí Žabky a zejména Delfíny, jimž předává základy techniky.",
  },
  {
    name: "Andrea Klímová",
    cred: "Seminář Plavání hrou a technika plaveckých stylů",
    text: "Plavání PŠ Lavia. Učí Žabky a dělá z nich Nebojsy.",
  },
  {
    name: "Hana Ptáčková Vlková",
    cred: "Trenér plavání II. třídy, cvičitel III. třídy, Mistr plavčí",
    text: "Závodní plavání RH Brno 1977–1984, sportovní potápění KPP Brno 1984–1991, reprezentace ČSSR/ČSR 1985–1990. Autorka metodiky Plavání hrou. Já to tady šéfuju… :-) A všem výše uvedeným i jejich předchůdcům vyjadřuji uctivé díky.",
  },
];

export default function Page() {
  return (
    <PageFrame title="Instruktoři" path="/instruktori/">
      {instructors.map((p) => (
        <p key={p.name}>
          <strong>{p.name}</strong>
          <br />
          {p.cred}
          <br />
          {p.text}
        </p>
      ))}
    </PageFrame>
  );
}
