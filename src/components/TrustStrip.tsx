const badges = [
  { icon: "M12 15v2m-6-6l6-6m6 6l-6-6m0 6l-3 3m3-3l3-3M21 21a3 3 0 01-3-3H5a3 3 0 01-3-3H4a3 3 0 01-3-3v-5a3 3 0 013-3h14a3 3 0 013 3v5a3 3 0 01-3 3z", label: "Free Wi-Fi" },
  { icon: "M8 15v5m4-9v9m4-13v13m4-9v9M3 21h18M4 21V8l8-5 8 5v13", label: "Free Parking" },
  { icon: "M19 11H5l-1 4h6l-2 3L21 11H13l1-4h6l1 3z", label: "4.5★ Service" },
  { icon: "M4 6h16M4 10h16M4 14h16M4 18h16", label: "Multi-cuisine Restaurant" },
  { icon: "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4z", label: "Family Friendly" },
  { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "24×7 Front Desk" },
];

export function TrustStrip() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 -mt-4">
      <div className="card !rounded-3xl px-6 py-6 sm:py-7">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-bodytext mb-5">
          Why guests choose Teak Resort
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-3">
          {badges.map((b) => (
            <div key={b.label} className="flex flex-col items-center text-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-teak-50 border border-teak-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-teak-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={b.icon} />
                </svg>
              </span>
              <span className="text-[13px] font-semibold text-ink leading-tight">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}