import type { Metadata } from "next";
import { site } from "./site";

export const pageSeo = {
  home: {
    path: "/",
    title: {
      absolute:
        "Plavecká škola Lavia Brno | Kurzy plavání pro děti a dospělé",
    },
    description:
      "Plavecká škola Lavia v Brně. Kurzy plavání pro děti i dospělé od začátečníků po kondiční plavce. Výuka v malých skupinkách na ZŠ Horní se slanou vodou.",
  },
  "plavani-deti": {
    path: "/plavani-deti/",
    title: "Plavání pro děti v Brně",
    description:
      "Kurzy plavání pro děti v Brně — Čolci, Žabky, Želvy a Delfíni KVR. Malé skupinky, výuka hrou, bezplatná zkušební lekce. Plavecká škola Lavia.",
  },
  "plavani-dospelych": {
    path: "/plavani-dospelych/",
    title: "Plavání a zdokonalovací kurzy pro dospělé v Brně",
    description:
      "Kurzy plavání pro dospělé v Brně — čtvrtek na ZŠ Horní, slaná voda, individuální přístup. Plavecká škola Lavia.",
  },
  "nazory-klientu": {
    path: "/nazory-klientu/",
    title: "Názory klientů",
    description:
      "Ohlasy rodičů a dospělých na kurzy plavání v Brně — Plavecká škola Lavia. Výuka hrou, malé skupinky, instruktoři.",
  },
  blog: {
    path: "/blog/",
    title: "Blog",
    description: "Aktuality plavecké školy Lavia Brno — kurzy plavání a novinky ze školy.",
  },
  kurzovne: {
    path: "/kurzovne/",
    title: "Kurzovné — kurzy plavání Brno",
    description:
      "Ceník kurzů plavání v Brně — PŠ Lavia 2026/2027: 4 290 Kč za pololetí, záloha 2 300 Kč. Příspěvky pojišťoven, Benefit plus a rodičovské vouchery.",
  },
  prihlaska: {
    path: "/prihlaska/",
    title: "Přihláška na kurzy plavání v Brně",
    description:
      "Přihláška na kurzy plavání v Brně — Plavecká škola Lavia. Jméno dítěte, skupinka, termín a kontakt na zákonného zástupce.",
  },
  kontakt: {
    path: "/kontakt/",
    title: "Kontakt",
    description:
      "Kontakt na plaveckou školu Lavia Brno — Hana Ptáčková Vlková, Grohova 5. Telefon 603 543 597, e-mail info@plavanilaviabrno.cz.",
  },
  "rozvrh-hodin": {
    path: "/rozvrh-hodin/",
    title: "Rozvrh kurzů plavání v Brně",
    description:
      "Rozvrh kurzů plavání v Brně — PŠ Lavia 2026/2027, úterý a čtvrtek na ZŠ Horní. Čolci, Žabky, Delfíni KVR, kondice. Volná místa.",
  },
  instruktori: {
    path: "/instruktori/",
    title: "Instruktoři",
    description:
      "Instruktoři a trenéři plavecké školy Lavia Brno. Metodika Plavání hrou, Hana Ptáčková Vlková.",
  },
  pravidla: {
    path: "/pravidla/",
    title: "Pravidla",
    description:
      "Pravidla zápisu, náhrad a provozu u bazénu v plavecké škole Lavia Brno.",
  },
  "organizace-pololeti": {
    path: "/organizace-pololeti/",
    title: "Organizace pololetí",
    description:
      "Termíny pololetí a dny, kdy plavecká škola Lavia v Brně neplave — prázdniny a přestávky v sezóně.",
  },
  "mista-kde-plaveme": {
    path: "/mista-kde-plaveme/",
    title: "Místa kde plaveme",
    description:
      "Bazény plavecké školy Lavia Brno: ZŠ Horní 16 (slaná voda) a ZŠ Jasanová 2 v Brně-Jundrově. Rozměry a hloubka.",
  },
} as const;

export type SeoKey = keyof typeof pageSeo;

export function metadataFor(key: SeoKey): Metadata {
  const page = pageSeo[key];
  const titleText =
    typeof page.title === "string" ? page.title : page.title.absolute;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: titleText,
      description: page.description,
      url: page.path,
      locale: "cs_CZ",
      type: "website",
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title: titleText,
      description: page.description,
    },
  };
}

export const sitemapEntries = Object.values(pageSeo).map((page) => ({
  path: page.path,
  priority: page.path === "/" ? 1 : 0.8,
}));
