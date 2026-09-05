import { HeroSlider } from "@/components/HeroSlider";
import { metadataFor } from "@/lib/seo";
import { groups, pools, site } from "@/lib/site";
import Link from "next/link";

export const metadata = metadataFor("home");

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      <section className="intro">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">Brno · od roku {site.since}</p>
            <h1 className="display">
              Plavecká škola Lavia Brno – kurzy plavání pro děti i dospělé
            </h1>
            <p className="lead">
              Kurzy plavání v Brně pro děti i dospělé. Malé skupinky, výuka
              hrou. Bazén se slanou vodou na ZŠ Horní.
            </p>
            <div className="intro-actions">
              <Link href="/prihlaska" className="btn">
                Přihláška
              </Link>
              <Link href="/rozvrh-hodin" className="btn-ghost">
                Rozvrh hodin
              </Link>
            </div>
          </div>
          <article className="prose-lavia">
            <p>
              <strong>Plavání</strong> se vine jako{" "}
              <strong>součást všeobecné vzdělanosti</strong> historií již od
              starověku. Ve starém Řecku bylo jedním ze základních vyučovacích
              předmětů v gymnáziích – kdo neuměl číst, psát a plavat, byl
              považován za nevzdělance. Za feudalismu patřilo pouze k výsadám
              rytířstva jako jedna ze „sedmi rytířských ctností“ a humanismus
              přinesl znovu jeho oblibu mezi širšími vrstvami. Od 19. století v
              Anglii začalo být plavání považováno opět za součást základního
              vzdělání.
            </p>
            <p>
              <strong>Zdravotní význam</strong> plavání z pohledu dnešního
              člověka není třeba zdůrazňovat, ani význam{" "}
              <strong>bezpečnostní</strong> – všichni víme, že plavání ideálně
              podporuje rovnoměrný rozvoj svalových skupin, u dětí
              psychomotorický vývoj, srdečně-cévní systém, metabolismus, dýchací
              systém, kloubní pohyblivost…
            </p>
            <p>
              A umět plavat je dobré zejména proto, abychom se neutopili… V
              kurzech plavecké školy Lavia k těmto důvodům, proč plavat, řadíme
              i ten stejně podstatný – totiž že{" "}
              <strong>pohyb ve vodě může být i velká zábava</strong>.
            </p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="skupiny">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Kurzy</p>
              <h2 id="skupiny" className="display" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}>
                Skupiny
              </h2>
            </div>
            <Link href="/plavani-deti" className="btn-ghost">
              Plavání dětí
            </Link>
          </div>
          <div className="groups">
            {groups.map((g) => (
              <article key={g.name}>
                <h3>{g.name}</h3>
                <span className="age">{g.age}</span>
                <p>{g.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 mb-0 text-[0.98rem] leading-[1.6] text-[var(--ink-soft)]">
            Plaveme v úterý a ve čtvrtek od 17.00 na ZŠ Horní. Volná místa jsou v{" "}
            <Link href="/rozvrh-hodin">rozvrhu hodin</Link>. Před zápisem je
            možná bezplatná zkušební lekce (ne o prázdninách).
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="mista">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Bazény</p>
              <h2 id="mista" className="display" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}>
                Kde plaveme
              </h2>
            </div>
            <Link href="/mista-kde-plaveme" className="btn-ghost">
              Více o místech
            </Link>
          </div>
          <div className="pools">
            {pools.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                {p.note ? <p className="note">{p.note}</p> : null}
                <p>
                  Bazén {p.size}. {p.water}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="nazor">
        <div className="wrap">
          <p className="eyebrow">Názor rodičů</p>
          <blockquote className="quote">
            <p id="nazor">
              „Moje dcera vaše kurzy navštěvovala 9 let a vždy jsme byly
              spokojeny, nejen s přístupem, pomůckami, ale i výsledkem, kterému
              se dcera ve vodě naučila. Vždy vás ráda budu doporučovat ostatním
              rodičům.“
            </p>
            <footer>Hana Kunická</footer>
          </blockquote>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-inner">
          <div>
            <h2>Chcete plavat u nás?</h2>
            <p>
              Napište na{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
              {" "}nebo volejte{" "}
              <a href={site.phoneHref}>{site.phone}</a>.
            </p>
          </div>
          <Link href="/prihlaska" className="btn">
            Přihláška do kurzu
          </Link>
        </div>
      </section>
    </>
  );
}
