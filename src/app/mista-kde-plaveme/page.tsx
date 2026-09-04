import { PageFrame } from "@/components/PageFrame";
import { metadataFor } from "@/lib/seo";
import { pools } from "@/lib/site";

export const metadata = metadataFor("mista-kde-plaveme");

export default function Page() {
  return (
    <PageFrame title="Místa kde plaveme" path="/mista-kde-plaveme/">
      {pools.map((p) => (
        <p key={p.name}>
          <strong>
            {p.name}
            {p.note ? ` (${p.note})` : ""}
          </strong>
          <br />
          Bazén {p.size}. {p.water}
        </p>
      ))}
    </PageFrame>
  );
}
