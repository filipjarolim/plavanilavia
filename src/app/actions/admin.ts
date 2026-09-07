"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { Season } from "@/content/season";
import seasonData from "@/content/season.json";

const COOKIE = "lavia_admin";
const SEASON_PATH = "src/content/season.json";

export type AdminState = {
  ok: boolean;
  message: string;
} | null;

function tokenForPassword(password: string) {
  const secret = process.env.ADMIN_PASSWORD ?? "";
  return createHash("sha256")
    .update(`lavia:${secret}:${password}`)
    .digest("hex");
}

function expectedToken() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return tokenForPassword(password);
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export async function isAdminAuthed() {
  const expected = expectedToken();
  if (!expected) return false;
  const jar = await cookies();
  const got = jar.get(COOKIE)?.value;
  return Boolean(got && safeEqual(got, expected));
}

export async function loginAdmin(
  _prev: AdminState,
  form: FormData,
): Promise<AdminState> {
  const password = String(form.get("password") ?? "");
  const expected = expectedToken();
  if (!expected || !process.env.ADMIN_PASSWORD) {
    return {
      ok: false,
      message: "Administrace ještě není nastavená (chybí ADMIN_PASSWORD).",
    };
  }
  if (!safeEqual(tokenForPassword(password), expected)) {
    return { ok: false, message: "Nesprávné heslo." };
  }
  const jar = await cookies();
  jar.set(COOKIE, expected, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return { ok: true, message: "Přihlášeno." };
}

export async function logoutAdmin() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

function lines(raw: string) {
  return raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseSeasonFromForm(form: FormData): Season {
  const base = structuredClone(seasonData) as Season;

  base.label = String(form.get("label") ?? base.label).trim() || base.label;
  base.scheduleTitle =
    String(form.get("scheduleTitle") ?? base.scheduleTitle).trim() ||
    base.scheduleTitle;
  base.venue = String(form.get("venue") ?? base.venue).trim() || base.venue;
  base.feePerTermKc = Number(form.get("feePerTermKc") ?? base.feePerTermKc);
  base.depositKc = Number(form.get("depositKc") ?? base.depositKc);
  base.depositDue =
    String(form.get("depositDue") ?? base.depositDue).trim() || base.depositDue;
  base.accountNote =
    String(form.get("accountNote") ?? base.accountNote).trim() ||
    base.accountNote;
  base.maxReplacements = Number(
    form.get("maxReplacements") ?? base.maxReplacements,
  );

  base.rows = base.rows.map((row, i) => ({
    group: String(form.get(`row_${i}_group`) ?? row.group).trim() || row.group,
    tuesday: lines(String(form.get(`row_${i}_tuesday`) ?? "")),
    thursday: lines(String(form.get(`row_${i}_thursday`) ?? "")),
  }));

  base.terms = base.terms.map((term, i) => {
    const breaksRaw = String(form.get(`term_${i}_breaks`) ?? "");
    const breaks = breaksRaw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const sep = line.includes("|") ? "|" : " — ";
        const [dates, ...rest] = line.split(sep);
        return {
          dates: (dates ?? "").trim(),
          name: rest.join(sep).trim() || "",
        };
      })
      .filter((b) => b.dates);

    return {
      name: String(form.get(`term_${i}_name`) ?? term.name).trim() || term.name,
      from: String(form.get(`term_${i}_from`) ?? term.from).trim() || term.from,
      to: String(form.get(`term_${i}_to`) ?? term.to).trim() || term.to,
      breaks: breaks.length ? breaks : term.breaks,
    };
  });

  return base;
}

async function commitSeasonJson(next: Season) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO ?? "filipjarolim/plavanilavia";
  const branch = process.env.GITHUB_BRANCH ?? "main";
  if (!token) {
    throw new Error("Chybí GITHUB_TOKEN — bez něj nejde uložit změny na web.");
  }

  const content = `${JSON.stringify(next, null, 2)}\n`;
  const api = `https://api.github.com/repos/${repo}/contents/${SEASON_PATH}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
  };

  const current = await fetch(`${api}?ref=${encodeURIComponent(branch)}`, {
    headers,
    cache: "no-store",
  });
  if (!current.ok) {
    throw new Error(`GitHub čtení selhalo (${current.status}).`);
  }
  const currentBody = (await current.json()) as { sha: string };

  const put = await fetch(api, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: `Aktualizace sezónních údajů (${next.label})`,
      content: Buffer.from(content, "utf8").toString("base64"),
      sha: currentBody.sha,
      branch,
    }),
  });
  if (!put.ok) {
    const detail = await put.text();
    throw new Error(`GitHub zápis selhal (${put.status}): ${detail.slice(0, 200)}`);
  }
}

export async function saveSeason(
  _prev: AdminState,
  form: FormData,
): Promise<AdminState> {
  if (!(await isAdminAuthed())) {
    return { ok: false, message: "Nejste přihlášeni." };
  }

  try {
    const next = parseSeasonFromForm(form);
    if (!Number.isFinite(next.feePerTermKc) || next.feePerTermKc <= 0) {
      return { ok: false, message: "Kurzovné musí být kladné číslo." };
    }
    await commitSeasonJson(next);
    revalidatePath("/rozvrh-hodin");
    revalidatePath("/organizace-pololeti");
    revalidatePath("/kurzovne");
    revalidatePath("/prihlaska");
    revalidatePath("/plavani-dospelych");
    return {
      ok: true,
      message:
        "Uloženo. Web se během cca 1 minuty sám přestaví (Vercel). Obnovte stránku rozvrhu.",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Uložení selhalo.";
    return { ok: false, message };
  }
}

export async function getSeasonForAdmin(): Promise<Season> {
  return structuredClone(seasonData) as Season;
}
