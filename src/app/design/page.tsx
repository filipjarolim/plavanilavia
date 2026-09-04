import { SocialPostMockup } from "@/components/design/SocialPostMockup";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import "./design.css";

export const metadata: Metadata = {
  title: "Design language",
  description: "Vizuální identita a ukázky příspěvků pro sociální sítě PŠ Lavia.",
  robots: { index: false, follow: false },
};

const colors = [
  { name: "Navy", token: "--navy", hex: "#0e2433", use: "Hlavičky, CTA, tmavé plochy" },
  { name: "Pool", token: "--pool", hex: "#1e6a97", use: "Akcenty, odkazy" },
  { name: "Pool deep", token: "--pool-deep", hex: "#15567c", use: "Hover, sekundární modrá" },
  { name: "Ink", token: "--ink", hex: "#122433", use: "Nadpisy, hlavní text" },
  { name: "Ink soft", token: "--ink-soft", hex: "#3d5363", use: "Odstavec, popisky" },
  { name: "Paper", token: "--paper", hex: "#f3f6f8", use: "Pozadí webu" },
  { name: "Foam", token: "--foam", hex: "#e7eef3", use: "Karty, jemné plochy" },
  { name: "White", token: "white", hex: "#ffffff", use: "Karty, tlačítka" },
] as const;

export default function DesignPage() {
  return (
    <div className="design-page">
      <div className="wrap">
        <header className="design-hero">
          <p className="eyebrow">Interní přehled</p>
          <h1>Design language &amp; sociální sítě</h1>
          <p>
            Vizuální směr pro web i příspěvky na Facebook a Instagram. Držíme se
            klidu, vody a důvěryhodnosti — ne křiklavých šablon.
          </p>
        </header>

        <section className="design-section" aria-labelledby="barvy">
          <h2 id="barvy">Barvy</h2>
          <p>
            Modrá a námořní tóny z webu. Na sociálních sítích používejte fotky z
            bazénu a tmavý přechod přes text, aby byl čitelný.
          </p>
          <div className="palette">
            {colors.map((c) => (
              <div key={c.name} className="swatch">
                <div
                  className="swatch-color"
                  style={{
                    background:
                      c.token === "white" ? "#ffffff" : `var(${c.token})`,
                  }}
                />
                <div className="swatch-meta">
                  <strong>{c.name}</strong>
                  <span>{c.hex}</span>
                  <span>{c.use}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="design-section" aria-labelledby="typografie">
          <h2 id="typografie">Typografie</h2>
          <p>
            Nadpisy v Fraunces (serif, klidný charakter). Text v Source Sans 3
            (čitelný, moderní, funguje i v malých popiscích).
          </p>
          <div className="type-samples">
            <div className="type-card">
              <p className="label">Display / Fraunces</p>
              <p className="type-display">Plavecká škola Lavia</p>
            </div>
            <div className="type-card">
              <p className="label">Display italic / citace, hero</p>
              <p className="type-display-italic">pod vodou jsme jako doma</p>
            </div>
            <div className="type-card">
              <p className="label">Eyebrow / štítek</p>
              <p className="type-eyebrow">Brno · od roku {site.since}</p>
            </div>
            <div className="type-card">
              <p className="label">Body / Source Sans 3</p>
              <p className="type-body">
                Kurzy pro děti i dospělé v malých skupinkách. Výuka hrou, bazén
                se slanou vodou na ZŠ Horní.
              </p>
            </div>
          </div>
        </section>

        <section className="design-section" aria-labelledby="principy">
          <h2 id="principy">Principy</h2>
          <p>Jak má vypadat obsah, aby působil jako Lavia a ne jako generický AI obsah.</p>
          <div className="principles">
            <article className="principle">
              <h3>Fotky z reálné výuky</h3>
              <p>
                Děti ve vodě, instruktoři, bazén. Žádné stock fotky ani přehnané
                filtry.
              </p>
            </article>
            <article className="principle">
              <h3>Málo textu na obrázku</h3>
              <p>
                Jedna myšlenka, krátký titulek. Detaily dejte do popisku pod
                příspěvek.
              </p>
            </article>
            <article className="principle">
              <h3>Klidná modrá</h3>
              <p>
                Tmavý gradient přes spodní část fotky. Logo v rohu, bílé CTA jen
                když je potřeba akce.
              </p>
            </article>
          </div>
        </section>

        <section className="design-section" aria-labelledby="instagram">
          <h2 id="instagram">Instagram — ukázky</h2>
          <p>Čtverec 1080×1080, portrét 1080×1350, story 1080×1920.</p>
          <div className="social-grid">
            <SocialPostMockup
              platform="Instagram"
              format="ig-square"
              formatLabel="1080 × 1080"
              title="pod vodou jsme jako doma"
              image="/images/slider-1.jpg"
              imageAlt="Dítě pod vodou v bazénu"
              layout="bottom"
              eyebrow={`Brno · od ${site.since}`}
            />
            <SocialPostMockup
              platform="Instagram"
              format="ig-portrait"
              formatLabel="1080 × 1350"
              title="Nová sezóna plavání v Brně"
              image="/images/slider-6.jpg"
              imageAlt="Děti se smějí ve vodě"
              eyebrow="Přihlášky"
              text="Malé skupinky, výuka hrou. Bezplatná zkušební lekce mimo prázdniny."
              cta="Přihláška na webu"
            />
            <SocialPostMockup
              platform="Instagram"
              format="ig-square"
              formatLabel="1080 × 1080 · citace"
              title="Názor rodičů"
              image="/images/slider-3.jpg"
              imageAlt="Dítě na plavecké podložce"
              quote="„Moje dcera vaše kurzy navštěvovala 9 let a vždy jsme byly spokojeny.“"
              quoteAuthor="Hana Kunická"
            />
            <SocialPostMockup
              platform="Instagram"
              format="ig-portrait"
              formatLabel="1080 × 1350 · info"
              title="Skupiny pro děti"
              variant="gradient"
              layout="top"
              eyebrow="Rozvrh"
              list={[
                { label: "Čolci", value: "2–4 roky" },
                { label: "Žabky", value: "4–6 let" },
                { label: "Delfíni KVR", value: "5–12 let" },
              ]}
              pill="Úterý a čtvrtek · ZŠ Horní"
            />
          </div>
          <div className="story-stack" style={{ marginTop: "1.5rem" }}>
            <SocialPostMockup
              platform="Instagram"
              format="story"
              formatLabel="1080 × 1920 · story"
              title="Zkušební lekce zdarma"
              image="/images/slider-2.jpg"
              imageAlt="Chlapec plave pod vodou"
              eyebrow="PŠ Lavia"
              text="Napište na info@plavanilaviabrno.cz nebo volejte 603 543 597."
              cta="Více na webu"
            />
            <SocialPostMockup
              platform="Instagram"
              format="story"
              formatLabel="1080 × 1920 · story"
              title="Bazén se slanou vodou"
              image="/images/slider-8.jpg"
              imageAlt="Děti při výuce plavání"
              layout="center"
              eyebrow="ZŠ Horní 16"
              text="Vhodné pro alergiky a astmatiky."
            />
          </div>
        </section>

        <section className="design-section" aria-labelledby="facebook">
          <h2 id="facebook">Facebook — ukázky</h2>
          <p>Landscape 1200×630 pro odkazové příspěvky, čtverec pro běžný post.</p>
          <div className="social-grid">
            <SocialPostMockup
              platform="Facebook"
              format="fb-landscape"
              formatLabel="1200 × 630"
              title="Plavecká škola Lavia — Brno od roku 1995"
              image="/images/slider-7.jpg"
              imageAlt="Výuka plavání v bazénu"
              eyebrow="O nás"
              text="Kurzy pro děti i dospělé. Malé skupinky, individuální přístup."
              cta="plavanilaviabrno.cz"
            />
            <SocialPostMockup
              platform="Facebook"
              format="ig-square"
              formatLabel="1080 × 1080"
              title="Kurzovné a přihlášky"
              variant="gradient"
              layout="top"
              eyebrow="Sezóna 2025/2026"
              list={[
                { label: "Úterý", value: "3 430 Kč" },
                { label: "Čtvrtek", value: "3 675 Kč" },
              ]}
              text="Záloha 2 000 Kč při přihlášce. Detaily na webu v sekci Kurzovné."
              cta="Přihláška"
            />
            <SocialPostMockup
              platform="Facebook"
              format="fb-landscape"
              formatLabel="1200 × 630 · rodičovský tip"
              title="Proč plavat s námi?"
              image="/images/slider-5.jpg"
              imageAlt="Děti plavou společně"
              eyebrow="Plavání dětí"
              text="Výuka hrou, malé skupinky, instruktoři, které rodiče znají jménem."
              pill="Zkušební lekce zdarma"
            />
            <SocialPostMockup
              platform="Facebook"
              format="ig-square"
              formatLabel="1080 × 1080 · kontakt"
              title="Máte dotaz?"
              image="/images/slider-4.jpg"
              imageAlt="Plavání s rodiči"
              eyebrow="Kontakt"
              text={`${site.person} · ${site.phone} · ${site.email}`}
              cta="Napište nám"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
