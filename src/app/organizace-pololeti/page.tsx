import { PageFrame } from "@/components/PageFrame";
import { season } from "@/content/season";
import { metadataFor } from "@/lib/seo";

export const metadata = metadataFor("organizace-pololeti");

export default function Page() {
  return (
    <PageFrame title="Organizace pololetí" path="/organizace-pololeti/">
      <p>
        <strong>Školní rok {season.label}</strong>
      </p>
      {season.terms.map((term) => (
        <p key={term.name}>
          <strong>{term.name}</strong>
          <br />
          Kurz trvá od {term.from} do {term.to}.
          <br />
          Neplaveme:{" "}
          {term.breaks.map((b) => `${b.dates} ${b.name}`).join("; ")}.
        </p>
      ))}
    </PageFrame>
  );
}
