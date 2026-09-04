# Plavecká škola Lavia

Web [plavanilaviabrno.cz](https://plavanilaviabrno.cz) — Next.js, bez databáze. Hosting: Vercel, vlastní doména `.cz`.

## Spuštění

```bash
npm install
npm run dev
```

Otevřít [http://localhost:3000](http://localhost:3000). Produkční build: `npm run build && npm start`.

## Změna obsahu

Ceny, termíny, záloha a rozvrh jsou v `src/content/season.ts`. Texty školy, kontakty a menu v `src/lib/site.ts`. Po `git push` Vercel web sám přestaví.

## Formuláře (bez databáze)

Přihláška a kontakt posílají e-mail přes [Resend](https://resend.com). V Vercelu nastavte:

- `RESEND_API_KEY`
- `FORM_TO` — výchozí `vlkovah@seznam.cz` (lze více adres oddělených čárkou)
- `FORM_FROM` — po ověření domény např. `Plavecká škola Lavia <info@plavanilaviabrno.cz>`
- `GOOGLE_SHEETS_WEBHOOK_URL` — volitelně webhook do Google Tabulky

Bez `RESEND_API_KEY` formulář návštěvníkovi řekne, ať napíše e-mail ručně.

## Doména na Vercelu

1. Projekt napojte na GitHub.
2. V Vercel → Domains přidejte `plavanilaviabrno.cz` a `www.plavanilaviabrno.cz`.
3. U registrátora nastavte DNS podle Vercelu (A / CNAME).
4. Kanonická adresa v kódu je `https://plavanilaviabrno.cz` (bez www).

WordPress záloha `.wpress` do gitu nepatří — sloužila jen k opsání textů.
