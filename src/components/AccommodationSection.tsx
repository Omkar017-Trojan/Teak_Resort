import Image from "next/image";

const WA = "https://wa.me/917304207783?text=";

const rooms = [
  {
    name: "Deluxe Cottage",
    image: "/images/room-deluxe.svg",
    alt: "Deluxe Cottage interior at Teak Resort Karjat",
    capacity: "2 Guests",
    bed: "King bed",
    price: "₹8,000",
    facilities: ["Private Balcony", "AC", "Hot Water", "Wi-Fi"],
    text: "A cosy cottage framed by teak trees — ideal for couples seeking a quiet escape.",
  },
  {
    name: "Family Room",
    image: "/images/room-family.svg",
    alt: "Family Room with two queen beds at Teak Resort Karjat",
    capacity: "4 Guests",
    bed: "2 Queen beds",
    price: "₹12,000",
    facilities: ["Garden View", "AC", "Wi-Fi", "Kids Friendly"],
    text: "Spacious room with two queen beds and garden views — built for families with children.",
  },
  {
    name: "Couple Suite",
    image: "/images/room-suite.svg",
    alt: "Couple Suite with private lounge at Teak Resort Karjat",
    capacity: "2 Guests",
    bed: "King bed + sofa",
    price: "₹15,000",
    facilities: ["Jacuzzi", "Living Area", "Minibar", "AC"],
    text: "Our premium suite with private jacuzzi, lounge space and curated amenities.",
    popular: true,
  },
  {
    name: "Group Villa",
    image: "/images/room-villa.svg",
    alt: "Group Villa with lawn at Teak Resort Karjat",
    capacity: "10 Guests",
    bed: "Flexible beds",
    price: "₹25,000",
    facilities: ["Private Lawn", "Kitchen", "Event Space", "AC"],
    text: "A standalone villa with private lawn — perfect for friend groups and small gatherings.",
  },
];

export function AccommodationSection() {
  return (
    <section id="rooms" className="py-20 md:py-24 bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Accommodation</span>
        <h2 className="section-title mt-5">Choose Your Stay</h2>
        <span className="section-rule" />
        <p className="section-sub">
          Four ways to stay — each room is air-conditioned, private and steps
          away from the pool and lawns.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {rooms.map((r) => (
            <article key={r.name} className="card card-hover overflow-hidden flex flex-col">
              <div className="relative">
                <Image
                  src={r.image}
                  alt={r.alt}
                  width={400}
                  height={250}
                  className="w-full h-44 object-cover"
                />
                {r.popular && (
                  <span className="absolute top-3 left-3 bg-forest text-white text-[11px] font-bold px-3 py-1 rounded-full tracking-wide">
                    POPULAR
                  </span>
                )}
                <span className="absolute top-3 right-3 bg-white/95 text-ink text-[11px] font-bold px-3 py-1 rounded-full">
                  {r.capacity}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-ink">{r.name}</h3>
                  <p className="text-xs text-bodytext">{r.bed}</p>
                </div>
                <p className="mt-2 text-sm text-bodytext leading-relaxed flex-1">{r.text}</p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {r.facilities.map((f) => (
                    <span
                      key={f}
                      className="text-[11px] font-semibold text-teak-700 bg-teak-50 border border-teak-100 px-2 py-1 rounded-full"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-hairline flex items-center justify-between">
                  <p className="text-sm text-ink">
                    <span className="font-extrabold text-lg">{r.price}</span>
                    <span className="text-bodytext text-xs">/night*</span>
                  </p>
                  <a
                    href={`${WA}Hello%2C%20I%20would%20like%20to%20enquire%20about%20the%20${encodeURIComponent(r.name)}%20at%20Teak%20Resort.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-green !py-2 !px-4 text-[13px]"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-bodytext">
          *Indicative pricing — final rates shared on WhatsApp based on dates and season.
        </p>
      </div>
    </section>
  );
}