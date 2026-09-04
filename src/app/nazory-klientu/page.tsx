import { PageFrame } from "@/components/PageFrame";
import { metadataFor } from "@/lib/seo";

export const metadata = metadataFor("nazory-klientu");

export default function Page() {
  return (
    <PageFrame title="Názory klientů" path="/nazory-klientu/">
      <blockquote className="quote mb-8">
        <p>
          Vážená paní Vlková, už delší dobu Vám chci napsat ohledně Vašich
          trenérů. Vždy s nimi byly dcery spokojeny a nadšeny, ale co provádí
          současní Mistři tréninku, baví nejen dcery, ale i mě jakožto
          přísedícího rodiče. Naprosto úžasní.
        </p>
        <footer>V. Ficbauer</footer>
      </blockquote>

      <blockquote className="quote mb-8">
        <p>
          Moc bych chtěla poděkovat za skvělou výuku plavání u obou našich dětí.
          Začínali jsme u vás, když bylo Janě sedm roků. Hned na první hodině mi
          váš trenér nabízel kontakt na závodního trenéra. Jsem ráda, že jsem to
          odmítla. Nic nám neuteklo, naopak Jana se neustále zlepšovala a téměř
          z každých závodů si odvážela medaile.
        </p>
        <p>
          Mladší Martin začínal ve čtyřech letech. Skvěle nám vyhovoval hravý
          přístup, přizpůsobený věkovým skupinám. Takže bych vám i vašim
          trenérům chtěla moc poděkovat.
        </p>
        <footer>Lenka Hrdová</footer>
      </blockquote>

      <blockquote className="quote mb-8">
        <p>
          Moje odborně vedená výuka plavání začala ve 27 letech v bazénku Hotelu
          Santon, kde paní Vlková pořádala hodiny plavání pro maminky s dětmi.
          Během asi 3 lekcí jsem se díky jejím srozumitelným instrukcím naučil
          správně dýchat do vody a hlavně pocítil radost z opravdového plavání.
          Investici do plavání považuji za jedno z mých nejlepších životních
          rozhodnutí.
        </p>
        <footer>Josef Svoboda</footer>
      </blockquote>

      <blockquote className="quote">
        <p>
          Chtěla bych poděkovat Vám a instruktorům vaší plavecké školy Lavia,
          kteří malé plaváčky postupně proměňují v šikovné plavce. Moje dcera
          vaše kurzy navštěvovala 9 let a vždy jsme byly spokojeny.
        </p>
        <footer>Hana Kunická</footer>
      </blockquote>
    </PageFrame>
  );
}
