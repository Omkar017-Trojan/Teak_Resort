import Image from "next/image";

const reels = [
  {
    title: "Resort Walkthrough",
    duration: "1:23",
    image: "/images/vid-resort.svg",
    alt: "Video walkthrough of Teak Resort",
  },
  {
    title: "Cuisine & Dining",
    duration: "2:15",
    image: "/images/gal-food-1.jpeg",
    alt: "Food served at Teak Resort restaurant",
  },
  {
    title: "Pool & Activities",
    duration: "1:45",
    image: "/images/vid-activities.svg",
    alt: "Video of pool and activities at Teak Resort",
  },
];

export function VideoSection() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Videos</span>
        <h2 className="section-title mt-5">Watch The Resort Come Alive</h2>
        <span className="section-rule" />
        <p className="section-sub">
          Short reels of the property, food and experiences — straight from our
          Instagram.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reels.map((r) => (
            <a
              key={r.title}
              href="https://instagram.com/teak.resort"
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover overflow-hidden group relative block"
            >
              <Image
                src={r.image}
                alt={r.alt}
                width={800}
                height={500}
                className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <svg className="w-6 h-6 text-teak-600 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="absolute bottom-3 right-3 bg-forest/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                {r.duration}
              </span>
              <span className="absolute bottom-3 left-4 text-white font-bold drop-shadow-[0_1px_4px_rgba(8,53,30,0.8)]">
                {r.title}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://instagram.com/teak.resort"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Watch all reels on Instagram
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}