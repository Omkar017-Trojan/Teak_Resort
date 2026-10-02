const items = [
  {
    icon: "M2 12h20M6 12a4 4 0 014-4h4a4 4 0 014 4M4 16h16a2 2 0 01-2 2H6a2 2 0 01-2-2z",
    title: "Swimming Pool",
    text: "Outdoor pool with mountain views plus a separate kids’ pool.",
  },
  {
    icon: "M3 3h18v2H3V3zm1 4h16l-1.5 12.5a2 2 0 01-2 1.5H7.5a2 2 0 01-2-1.5L4 7zm5 4v6m6-6v6",
    title: "Restaurant",
    text: "Indian, Chinese and barbecue grill with breakfast buffet.",
  },
  {
    icon: "M8 15v5m4-9v9m4-13v13m4-9v9M3 21h18M4 21V8l8-5 8 5v13",
    title: "Free Parking",
    text: "Ample free self-parking right on the property.",
  },
  {
    icon: "M5 12.55a11 11 0 0114.08 0M8.53 16.11a6 6 0 016.95 0M12 20h.01M2 8.82a15 15 0 0120 0",
    title: "Free Wi-Fi",
    text: "High-speed internet across rooms and common areas.",
  },
  {
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2h-2m0 0H7a2 2 0 00-2 2v6a2 2 0 002 2h2m2-4h4m7-8v9m-9-9h9m7-8V7a1 1 0 00-1-1h-1m-1 1v3m0 0h3m-3 0a1 1 0 112 0 1 1 0 01-2 0z",
    title: "Events & Lawns",
    text: "Wedding lawns and banquet spaces for up to 650 guests.",
  },
  {
    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
    title: "Garden & Bonfire",
    text: "Teak-shaded lawns, evening bonfire and indoor games.",
  },
];

export function AmenitiesSection() {
  return (
    <section id="amenities" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Amenities</span>
        <h2 className="section-title mt-5">Everything You Need For A Perfect Stay</h2>
        <span className="section-rule" />
        <p className="section-sub">
          Only confirmed facilities — the same ones our guests rate us 4.5 stars for.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it) => (
            <div key={it.title} className="card card-hover p-7 text-center">
              <span className="mx-auto w-14 h-14 rounded-2xl bg-teak-50 border border-teak-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-teak-600" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={it.icon} />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{it.title}</h3>
              <p className="mt-2 text-sm text-bodytext leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}