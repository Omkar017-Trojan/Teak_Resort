const groups = [
  {
    title: "Relaxation",
    icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    items: ["Poolside mornings", "Hot tub evenings", "Quiet garden corners"],
  },
  {
    title: "Family Time",
    icon: "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4z",
    items: ["Kids’ pool & lawn games", "Farm visits", "Bonfire nights"],
  },
  {
    title: "Couples",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 9v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    items: ["Candlelight dinners", "Couple suites with jacuzzi", "Sunset photography"],
  },
  {
    title: "Celebrations",
    icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.5 5.5L21 10l-5 3 2 6-5-3-5 3 2-6-5-3 3.5-1.5L11 3z",
    items: ["Weddings up to 650", "Birthday décor", "Pre-wedding functions"],
  },
  {
    title: "Group Stays",
    icon: "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87h6a4 4 0 013 3.87M13 7a4 4 0 11-8 0 4 4 0 018 0zm6 0a4 4 0 11-8 0 4 4 0 018 0z",
    items: ["Corporate offsites", "Group villas", "Team activities"],
  },
  {
    title: "Nature & Trails",
    icon: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6",
    items: ["Buddhist caves (41 min)", "Garbett Point trek", "Matheran outings"],
  },
];

export function ExperiencesSection() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Experiences</span>
        <h2 className="section-title mt-5">More Than A Stay</h2>
        <span className="section-rule" />
        <p className="section-sub">
          What you actually come here for — slow mornings, loud celebrations
          and everything in between.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g) => (
            <div key={g.title} className="card card-hover p-6">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-xl bg-teak-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={g.icon} />
                  </svg>
                </span>
                <h3 className="text-lg font-bold text-ink">{g.title}</h3>
              </div>
              <ul className="mt-4 space-y-2">
                {g.items.map((i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-bodytext">
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-teak-500 shrink-0" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}