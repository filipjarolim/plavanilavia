import { ContactForm } from "@/components/ContactForm";
import { PageFrame } from "@/components/PageFrame";
import { metadataFor } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = metadataFor("kontakt");

export default function Page() {
  return (
    <PageFrame title="Kontakt" path="/kontakt/">
      <p>
        <strong>{site.person}</strong>
        <br />
        {site.address.street}
        <br />
        {site.address.city} {site.address.zip}
      </p>
      <p>
        IČ: {site.ico}
        <br />
        Bankovní spojení: {site.bank}
      </p>
      <p>
        tel.: <a href={site.phoneHref}>{site.phone}</a>
        <br />
        e-mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p>
        Chcete-li se přihlásit do kurzu nebo máte-li dotazy, náměty či
        připomínky, zanechte nám vzkaz:
      </p>
      <ContactForm />
      <p>
        Údaje z formuláře posíláme e-mailem škole, neukládáme je do databáze.
      </p>
    </PageFrame>
  );
}
