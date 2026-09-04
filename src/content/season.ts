/** Sezónní údaje — při změně ceny, termínů nebo obsazenosti stačí upravit tento soubor. */

export const season = {
  label: "2026/2027",
  feePerTermKc: 4290,
  depositKc: 2300,
  depositDue: "15. 9. 2026",
  account: "184064497 / 0600",
  accountNote:
    "Do zprávy pro příjemce uveďte jméno dítěte a termín (např. „Jan Novák, čt 17.00“).",
  terms: [
    {
      name: "I. pololetí",
      from: "1. 10. 2026",
      to: "31. 1. 2027",
      breaks: [
        { dates: "29.–30. 10. 2026", name: "podzimní prázdniny" },
        { dates: "14. 12. 2026 – 3. 1. 2027", name: "vánoční prázdniny" },
      ],
    },
    {
      name: "II. pololetí",
      from: "1. 2. 2027",
      to: "15. 6. 2027",
      breaks: [
        { dates: "22.–28. 2. 2027", name: "jarní prázdniny" },
        { dates: "25. 3. 2027", name: "velikonoční prázdniny (čtvrtek)" },
      ],
    },
  ],
  groups: [
    "Čolci",
    "Žabky",
    "Delfíni KVR",
    "Kondiční KVR",
    "Želvy",
  ] as const,
  scheduleTitle: "Rozvrh hodin pro sezónu 2026/2027",
  venue: "ZŠ Horní",
  rows: [
    {
      group: "Čolci (2–4 roky)",
      tuesday: ["17.00–17.30, obsazeno"],
      thursday: ["17.00–17.30, 2 místa", "17.30–18.00, 4 místa"],
    },
    {
      group: "Žabky (4–6 let)",
      tuesday: ["17.00–17.45, obsazeno", "17.45–18.30, 2 místa"],
      thursday: ["17.00–17.45, 1 místo", "17.45–18.30, 4 místa"],
    },
    {
      group: "Delfíni KVR (6–12 let)",
      tuesday: ["17.00–17.45, 3 místa", "17.45–18.30, 2 místa"],
      thursday: ["17.00–17.45, 4 místa", "17.45–18.30, 4 místa"],
    },
    {
      group: "Kondiční KVR",
      tuesday: ["17.45–18.30, 3 místa"],
      thursday: ["17.45–18.30, 5 míst"],
    },
    {
      group: "Kondiční dospělí",
      tuesday: ["17.45–18.30"],
      thursday: ["—"],
    },
  ],
  adults: {
    day: "čtvrtek",
    time: "17.30–18.00",
    venue: "ZŠ Horní",
    lessonKc: 460,
    cycle: 5,
    consultKc: 650,
    laneRentKc: "800–1 500 Kč",
    privateKc: "950–5 000 Kč",
  },
  maxReplacements: 4,
} as const;
