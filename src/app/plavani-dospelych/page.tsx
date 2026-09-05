import { PageFrame } from "@/components/PageFrame";
import { season } from "@/content/season";
import { metadataFor } from "@/lib/seo";

export const metadata = metadataFor("plavani-dospelych");

export default function Page() {
  return (
    <PageFrame
      title="Plavání a zdokonalovací kurzy pro dospělé v Brně"
      path="/plavani-dospelych/"
    >
      <p>
        Pravidelné lekce pro dospělé probíhají ve čtvrtek od{" "}
        {season.adults.time} v bazénu {season.adults.venue}, který je pro výuku
        ideální. Voda je ošetřována mořskou solí (technologie vhodná i pro
        alergiky a astmatiky).
      </p>
      <p>
        Je to bohužel jediný termín, který máme pro dospělé k dispozici s ohledem
        na vytíženost ostatních hodin.
      </p>
      <p>
        Přístup ke klientům je individuální, vycházíme z konkrétních potřeb,
        možností a pokročilosti. Cena lekce je {season.adults.lessonKc} Kč.
        Klienty zapisujeme v cyklech {season.adults.cycle} lekcí; pokud se z
        dohodnutého termínu omluví 24 hodin předem, lekce není započítána.
      </p>
      <p>
        Další možností jsou individuální konzultace v hodinách pro veřejnost
        nebo pronájem soukromého bazénu (cena od {season.adults.privateKc}).
        Konzultace správné techniky u pokročilých: {season.adults.consultKc} Kč
        plus pronájem dráhy {season.adults.laneRentKc}.
      </p>
    </PageFrame>
  );
}
