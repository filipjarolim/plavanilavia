import { AdminEditor, AdminLogin } from "@/components/AdminPanel";
import { isAdminAuthed, getSeasonForAdmin } from "@/app/actions/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administrace",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthed();
  const season = await getSeasonForAdmin();

  return (
    <div className="wrap py-12">
      <h1 className="page-title">Administrace PŠ Lavia</h1>
      <p className="mb-8 max-w-2xl text-[var(--ink-soft)]">
        Úprava obsazenosti, rozvrhu, kurzovného a organizace pololetí. Stejná
        data, která se ukazují na veřejném webu — bez WordPressu a bez placené
        databáze.
      </p>
      {authed ? <AdminEditor season={season} /> : <AdminLogin />}
    </div>
  );
}
