import { PageFrame } from "@/components/PageFrame";
import { metadataFor } from "@/lib/seo";

export const metadata = metadataFor("blog");

export default function Page() {
  return (
    <PageFrame title="Blog" path="/blog/">
      <p>
        Na původním webu je zatím jen zkušební příspěvek z března 2022. Tady
        blog zatím necháváme prázdný — až bude co psát, doplníme to.
      </p>
    </PageFrame>
  );
}
