const packs = [
  {
    title: "Weekend Getaway",
    nights: "2N / 3D",
    price: "12,000",
    features: ["2 nights stay", "Daily breakfast", "Pool access", "Welcome drink"],
    popular: false,
    msg: "Weekend Getaway package",
  },
  {
    title: "Family Fun",
    nights: "3N / 4D",
    price: "30,000",
    features: ["3 nights stay", "All meals included", "Kids’ pool & lawn games", "Bonfire evening"],
    popular: true,
    msg: "Family Fun package",
  },
  {
    title: "Couple’s Retreat",
    nights: "2N / 3D",
    price: "18,000",
    features: ["2 nights in Couple Suite", "Candlelight dinner", "Hot tub access", "Late check-out"],
    popular: false,
    msg: "Couple’s Retreat package",
  },
  {
    title: "Corporate Offsite",
    nights: "2N / 3D",
    price: "25,000",
    features: ["Group rooms", "Meeting hall", "All meals", "Team activities"],
    popular: false,
    msg: "Corporate Offsite package",
  },
];

export function PackagesSection() {
  return (
    <section id="packages" className="py-20 md:py-24 bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Packages</span>
        <h2 className="section-title mt-5">Simple, Transparent Packages</h2>
        <span className="section-rule" />
        <p className="section-sub">
          Pick a starting point — we&#8217;ll tailor dates, meals and activities
          over WhatsApp.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {packs.map((p) => (
            <div
              key={p.title}
              className={`rounded-3xl p-7 flex flex-col transition-all duration-300 ${
                p.popular
                  ? "bg-forest text-white shadow-[0_24px_60px_-20px_rgba(8,53,30,0.55)] scale-[1.03]"
                  : "card card-hover"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className={`font-bold ${p.popular ? "text-white" : "text-ink"}`}>
                  {p.title}
                </h3>
                {p.popular && (
                  <span className="bg-teak-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full tracking-wider">
                    POPULAR
                  </span>
                )}
              </div>
              <p className={`text-xs mt-1 ${p.popular ? "text-teak-200" : "text-bodytext"}`}>
                {p.nights}
              </p>

              <p className="mt-5">
                <span className={`text-[2rem] font-extrabold leading-none ${p.popular ? "text-white" : "text-ink"}`}>
                  ₹{p.price}
                </span>
                <span className={`text-sm ml-1 ${p.popular ? "text-teak-200" : "text-bodytext"}`}>
                  onwards
                </span>
              </p>

              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2.5 text-sm ${p.popular ? "text-teak-100" : "text-bodytext"}`}
                  >
                    <svg
                      className={`w-4 h-4 mt-0.5 shrink-0 ${p.popular ? "text-teak-400" : "text-teak-600"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L21 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/917304207783?text=${encodeURIComponent(`Hello, I would like to enquire about the ${p.msg} at Teak Resort.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 btn w-full ${p.popular ? "bg-teak-500 hover:bg-teak-400 text-white shadow-[0_8px_20px_rgba(34,197,94,0.4)]" : "btn-ghost"}`}
              >
                Enquire Now
              </a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-bodytext">
          Prices are indicative and vary by season. Message us for an exact quote.
        </p>
      </div>
    </section>
  );
}