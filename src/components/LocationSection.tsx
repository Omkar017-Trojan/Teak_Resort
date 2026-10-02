const landmarks = [
  { name: "Kondhane Buddhist Caves", time: "41 min drive" },
  { name: "Garbett Point", time: "52 min drive" },
  { name: "Matheran Hill Station", time: "54 min drive" },
  { name: "Della Adventure Park", time: "1 hr 15 min drive" },
];

const travel = [
  { name: "Navi Mumbai Airport", time: "1 hr 10 min" },
  { name: "Mumbai (CSMIA)", time: "2 hrs 10 min" },
  { name: "Pune Airport", time: "2 hrs 41 min" },
  { name: "Karjat Railway Station", time: "4.3 mi" },
];

export function LocationSection() {
  return (
    <section className="py-20 md:py-24 bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Location</span>
        <h2 className="section-title mt-5">Find Us In Karjat</h2>
        <span className="section-rule" />
        <p className="section-sub">
          House No.865, Survey No.52/2, 52/3, Savele, Karjat, Maharashtra 410201
        </p>

        <div className="mt-12 grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="card !overflow-hidden p-0">
            <iframe
              title="Teak Resort location on Google Maps"
              className="w-full h-[340px] lg:h-full min-h-[340px] border-0"
              src="https://www.google.com/maps?q=18.935152,73.366574&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="card p-6">
              <span className="w-10 h-10 rounded-xl bg-teak-50 border border-teak-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-teak-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <h3 className="mt-3 font-bold text-ink">Nearby Landmarks</h3>
              <ul className="mt-3 space-y-2">
                {landmarks.map((l) => (
                  <li key={l.name} className="flex justify-between gap-3 text-sm text-bodytext">
                    <span>{l.name}</span>
                    <span className="text-teak-700 font-semibold whitespace-nowrap">{l.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <span className="w-10 h-10 rounded-xl bg-teak-50 border border-teak-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-teak-600" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 2 9 18zm0-16v14" />
                </svg>
              </span>
              <h3 className="mt-3 font-bold text-ink">Travel Information</h3>
              <ul className="mt-3 space-y-2">
                {travel.map((t) => (
                  <li key={t.name} className="flex justify-between gap-3 text-sm text-bodytext">
                    <span>{t.name}</span>
                    <span className="text-teak-700 font-semibold whitespace-nowrap">{t.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-ink">Get Directions</h3>
                <p className="text-sm text-bodytext mt-1">
                  Open Teak Resort in Google Maps for turn-by-turn navigation.
                </p>
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=18.935152,73.366574"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-green shrink-0"
              >
                Directions
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}