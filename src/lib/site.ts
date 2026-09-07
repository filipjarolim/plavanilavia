export const site = {
  name: "Plavecká škola Lavia",
  shortName: "Lavia",
  url: "https://plavanilaviabrno.cz",
  since: 1995,
  phone: "603 543 597",
  phoneHref: "tel:+420603543597",
  email: "info@plavanilaviabrno.cz",
  formEmail: "info@plavanilaviabrno.cz",
  person: "Hana Ptáčková Vlková",
  address: {
    street: "Grohova 5",
    city: "Brno",
    zip: "602 00",
  },
  ico: "62082124",
  bank: "184064497 / 0600",
} as const;

export const slides = [
  {
    src: "/images/slider-1.jpg",
    caption: "pod vodou jsme jako doma",
    alt: "Dívka plave pod vodou mezi obručemi, Plavecká škola Lavia Brno",
  },
  {
    src: "/images/slider-2.jpg",
    caption: "vítáme vás u nás",
    alt: "Chlapec plave pod vodou a dívá se do kamery, kurzy plavání Lavia",
  },
  {
    src: "/images/slider-3.jpg",
    caption: "hrajeme si",
    alt: "Dítě na plavecké podložce v bazénu ZŠ Horní, výuka plavání v Brně",
  },
  {
    src: "/images/slider-4.jpg",
    caption: "s mámou",
    alt: "Plavání dětí s rodiči v plavecké škole Lavia",
  },
  {
    src: "/images/slider-5.jpg",
    caption: "s kamarády",
    alt: "Děti plavou společně v bazénu, PŠ Lavia Brno",
  },
  {
    src: "/images/slider-6.jpg",
    caption: "bavíme se",
    alt: "Dvě děti se smějí ve vodě na kurzu plavání Lavia",
  },
  {
    src: "/images/slider-7.jpg",
    caption: "a hrou dosáhneme profesionálních výsledků",
    alt: "Výuka plavecké techniky hrou v plavecké škole Lavia",
  },
  {
    src: "/images/slider-8.jpg",
    caption: "plavání je zábava",
    alt: "Děti při hravé výuce plavání v Brně",
  },
  {
    src: "/images/slider-9.jpg",
    caption: "s pomůckami pestřejší",
    alt: "Plavecké pomůcky při výuce v bazénu PŠ Lavia",
  },
] as const;

export const nav = [
  { href: "/", label: "Lavia" },
  {
    href: "/plavani-deti",
    label: "Plavání",
    children: [
      { href: "/plavani-deti", label: "Plavání dětí" },
      { href: "/plavani-dospelych", label: "Plavání pro dospělé" },
    ],
  },
  { href: "/blog", label: "Blog" },
  { href: "/nazory-klientu", label: "Názory klientů" },
  { href: "/kurzovne", label: "Kurzovné" },
  { href: "/prihlaska", label: "Přihláška" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const sideNav = [
  { href: "/rozvrh-hodin", label: "Rozvrh hodin" },
  { href: "/instruktori", label: "Instruktoři" },
  { href: "/pravidla", label: "Pravidla" },
  { href: "/organizace-pololeti", label: "Organizace pololetí" },
  { href: "/mista-kde-plaveme", label: "Místa kde plaveme" },
] as const;

export const groups = [
  {
    name: "Čolci",
    age: "2–4 roky",
    text: "Plavání dětí s rodiči. V programu se počítá s jejich asistencí.",
  },
  {
    name: "Žabky",
    age: "4–6 let",
    text: "Začátečníci a mírně pokročilí, už bez rodičů ve vodě.",
  },
  {
    name: "Želvy",
    age: "8–14 let",
    text: "Trošku starší začátečníci, s individuálním zadáním jako při výuce dospělých.",
  },
  {
    name: "Delfíni KVR",
    age: "5–12 let",
    text: "Klub vodních radostí. Pro zařazení dítě uplave 17 m; potřebuje brýle a ploutve, později šnorchl.",
  },
  {
    name: "Kondiční KVR",
    age: "10–14 let",
    text: "Pokročilí. Technika, kondice a hry — vodní pólo, potápění, základy dalších vodních sportů.",
  },
] as const;

export const pools = [
  {
    name: "ZŠ Horní 16, Brno-střed",
    note: "nad ulicí Vídeňskou",
    size: "17 × 12,5 m, hloubka 80–160 cm",
    water:
      "Voda ošetřená mořskou solí místo chloru — vhodný pro astmatiky, alergiky a doporučovaný kožními lékaři.",
  },
  {
    name: "ZŠ Jasanová 2, Brno-Jundrov",
    note: null,
    size: "12,5 × 8 m, hloubka 70–130 cm",
    water:
      "Klasická úprava chlorem, obsah udržovaný na nejnižších hodnotách.",
  },
] as const;
