import Image from "next/image";

const points = [
  {
    title: "40 rooms & cottages",
    text: "AC rooms with garden or courtyard views, private bathrooms and modern comforts.",
  },
  {
    title: "Weddings & events for 650",
    text: "Lawns and banquet spaces for destination weddings, pre-wedding functions and corporate offsites.",
  },
  {
    title: "Rated 4.5★ by guests",
    text: "Loved by 1,168 guests for our service, food, cleanliness and natural setting.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="relative">
          <div className="rounded-[2rem] overflow-hidden border border-hairline shadow-[0_24px_60px_-30px_rgba(8,53,30,0.4)]">
            <Image
              src="/images/about.jpeg"
              alt="Entrance gate of Teak Resort with signboard, Savele Karjat"
              width={800}
              height={500}
              className="w-full h-auto"
            />
          </div>
          <div className="orb orb-sm float-med -top-4 -left-3 hidden sm:block" />
          <div className="absolute -bottom-5 right-4 bg-forest text-white rounded-2xl px-5 py-4 shadow-[0_16px_40px_-12px_rgba(8,53,30,0.5)]">
            <p className="text-2xl font-extrabold leading-none">1,168+</p>
            <p className="text-xs text-teak-200 mt-1">Google reviews</p>
          </div>
        </div>

        <div>
          <span className="eyebrow">About Teak Resort</span>
          <h2 className="mt-5 text-3xl md:text-[2.5rem] font-extrabold leading-tight tracking-tight text-ink">
            A peaceful escape in the hills of{" "}
            <span className="text-teak-600">Karjat.</span>
          </h2>
          <span className="section-rule !ml-0 !mr-0" />
          <p className="mt-5 text-bodytext leading-relaxed">
            Nestled in the village of Savele, Teak Resort blends warm
            hospitality with nature&#8217;s calm. Whether it&#8217;s a couple&#8217;s
            weekend, a family vacation or a 650-guest celebration, everything you
            need is in one place.
          </p>

          <ul className="mt-7 space-y-4">
            {points.map((p) => (
              <li key={p.title} className="flex gap-3.5">
                <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-teak-600 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L21 7" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-ink">{p.title}</p>
                  <p className="text-sm text-bodytext leading-relaxed mt-0.5">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}