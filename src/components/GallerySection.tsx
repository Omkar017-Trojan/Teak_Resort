import Image from "next/image";

const GOOGLE_PHOTOS =
  "https://www.google.com/maps/place//data=!4m3!3m2!1s0x3be7fbe0f8282c81:0xee4ce330f56c8999!10e5";
const INSTAGRAM = "https://instagram.com/teak.resort";

const tiles = [
  { name: "Resort", image: "/images/gal-resort.jpeg", alt: "Teak Resort property overview" },
  { name: "Rooms", image: "/images/rooms.jpeg", alt: "Rooms and cottages at Teak Resort" },
  { name: "Pool", image: "/images/gal-pool.jpeg", alt: "Swimming pool at Teak Resort Karjat" },
  { name: "Food", image: "/images/gal-food.jpeg", alt: "Indian thali served at Teak Resort restaurant" },
  { name: "Activities", image: "/images/gal-activities.jpeg", alt: "Guests playing pool at Teak Resort games room" },
  { name: "Events", image: "/images/events.jpeg", alt: "Weddings and events at Teak Resort" },
  { name: "Surroundings", image: "/images/gal-surroundings.jpeg", alt: "Aerial view of Teak Resort and Karjat greenery" },
];

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-24 bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Gallery</span>
        <h2 className="section-title mt-5">See The Resort For Yourself</h2>
        <span className="section-rule" />
        <p className="section-sub">
          Every category opens our full photo library on Google Maps — the same
          gallery you see on the resort&#8217;s Google listing. Follow Instagram
          for reels and updates.
        </p>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {tiles.map((t, i) => (
            <div
              key={t.name}
              className={`card card-hover overflow-hidden group relative ${
                i === 0 ? "col-span-2 lg:row-span-2" : ""
              }`}
            >
              <a
                href={GOOGLE_PHOTOS}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
                aria-label={`View ${t.name} photos on Google Maps`}
              >
                <div className={i === 0 ? "h-full" : ""}>
                  <Image
                    src={t.image}
                    alt={t.alt}
                    width={800}
                    height={500}
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      i === 0 ? "h-56 sm:h-full min-h-[220px]" : "h-40 sm:h-44"
                    }`}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/85 to-transparent p-4 pt-10">
                  <p className="text-white font-bold leading-tight">{t.name}</p>
                  <p className="text-teak-200 text-xs mt-0.5 flex items-center gap-1">
                    View on Google Maps
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </p>
                </div>
              </a>

              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.name} photos on Teak Resort Instagram`}
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-[0_4px_12px_rgba(8,53,30,0.25)] flex items-center justify-center transition-all hover:scale-110"
              >
                <InstagramGlyph className="w-4 h-4 text-teak-700" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={GOOGLE_PHOTOS}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Open the full gallery on Google Maps
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}