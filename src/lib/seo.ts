import type { Metadata } from "next";
import { site } from "./site";

export const pageSeo = {
  home: {
    path: "/",
    title: {
      absolute:
        "Plavání Lavia Brno | Plavecká škola Lavia — kurzy pro všechny věkové kategorie",
    },
    description:
      "Plavecká škola Lavia v Brně od roku 1995. Kurzy plavání pro děti i dospělé v malých skupinkách, výuka hrou. Bazén ZŠ Horní se slanou vodou.",
  },
  "plavani-deti": {
    path: "/plavani-deti/",
    title: "Plavání dětí",
    description:
      "Kurzy plavání pro děti v Brně: Čolci, Žabky, Želvy a Delfíni KVR. Malé skupinky, výuka hrou, bezplatná zkušební lekce. PŠ Lavia.",
  },
  "plavani-dospelych": {
    path: "/plavani-dospelych/",
    title: "Plavání pro dospělé",
    description:
      "Lekce plavání pro dospělé ve čtvrtek na ZŠ Horní v Brně. Individuální přístup, slaná voda. Plavecká škola Lavia.",
  },
  blog: {
    path: "/blog/",
    title: "Blog",
    description: "Aktuality plavecké školy Lavia v Brně.",
  },
  "nazory-klientu": {
    path: "/nazory-klientu/",
    title: "Názory klientů",
    description:
      "Ohlasy rodičů a dospělých na kurzy plavání PŠ Lavia v Brně. Výuka hrou, malé skupinky, instruktoři.",
  },
  kurzovne: {
    path: "/kurzovne/",
    title: "Kurzovné",
    description:
      "Kurzovné PŠ Lavia pro školní rok 2026/2027: 4 290 Kč za pololetí, záloha 2 300 Kč. Příspěvky pojišťoven, Benefit plus a rodičovské vouchery.",
  },
  prihlaska: {
    path: "/prihlaska/",
    title: "Přihláška",
    description:
      "Přihláška do kurzu plavání PŠ Lavia Brno. Jméno dítěte, skupinka, termín a kontakt na zákonného zástupce.",
  },
  kontakt: {
    path: "/kontakt/",
    title: "Kontakt",
    description:
      "Plavecká škola Lavia, Hana Ptáčková Vlková, Grohova 5, Brno. Telefon 603 543 597, e-mail info@plavanilaviabrno.cz.",
  },
  "rozvrh-hodin": {
    path: "/rozvrh-hodin/",
    title: "Rozvrh hodin",
    description:
      "Rozvrh kurzů plavání PŠ Lavia 2026/2027: úterý a čtvrtek na ZŠ Horní v Brně. Čolci, Žabky, Delfíni KVR, kondice. Volná místa.",
  },
  instruktori: {
    path: "/instruktori/",
    title: "Instruktoři",
    description:
      "Instruktoři a trenéři plavecké školy Lavia v Brně. Metodika Plavání hrou, Hana Ptáčková Vlková.",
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
      "Termíny pololetí a dny, kdy PŠ Lavia v Brně neplave — prázdniny a přestávky v sezóně.",
  },
  "mista-kde-plaveme": {
    path: "/mista-kde-plaveme/",
    title: "Místa kde plaveme",
    description:
      "Bazény PŠ Lavia: ZŠ Horní 16 (slaná voda) a ZŠ Jasanová 2 v Brně-Jundrově. Rozměry a hloubka.",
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
