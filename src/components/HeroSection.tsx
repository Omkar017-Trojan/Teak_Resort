import Image from "next/image";

const WA =
  "https://wa.me/917304207783?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20stay%20at%20Teak%20Resort.";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      {/* soft background blobs */}
      <div className="blob bg-teak-200 w-[420px] h-[420px] -top-40 -right-32" />
      <div className="blob bg-teak-100 w-[340px] h-[340px] top-64 -left-40" />

      {/* floating glossy orbs */}
      <div className="orb orb-md float-slow top-28 left-[6%]" />
      <div className="orb orb-sm float-med top-52 right-[8%]" />
      <div className="orb orb-lg float-slow bottom-16 left-[12%] opacity-70" />
      <div className="orb orb-sm float-med bottom-32 right-[22%]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <div className="animate-fade-up">
          <span className="eyebrow">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Savele, Karjat &#183; Maharashtra
          </span>

          <h1 className="mt-6 text-[2.6rem] leading-[1.08] sm:text-6xl font-extrabold tracking-tight text-ink">
            Where Nature Meets{" "}
            <span className="text-teak-600">Luxury.</span>
          </h1>

          <p className="mt-5 text-lg text-bodytext leading-relaxed max-w-xl">
            A countryside retreat with 40 rooms, a swimming pool, multi-cuisine
            dining and event spaces for up to 650 guests — just a short drive
            from Mumbai and Pune.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-green">
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Enquire on WhatsApp
            </a>
            <a href="#rooms" className="btn btn-ghost">
              Explore Resort
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

          <div className="mt-9 flex items-center gap-5 flex-wrap">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2.5">
                {["#16a34a", "#15803d", "#0f5c2f"].map((c) => (
                  <span
                    key={c}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: c }}
                  >
                    &#9733;
                  </span>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-ink leading-tight">
                  4.5 &#9733; &#183; 1,168 Google reviews
                </p>
                <p className="text-xs text-bodytext">Trusted by 500+ guests yearly</p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-hairline" />
            <div>
              <p className="text-sm font-bold text-ink leading-tight">40 Rooms</p>
              <p className="text-xs text-bodytext">Events up to 650 guests</p>
            </div>
          </div>
        </div>

        <div className="relative animate-fade-up">
          <div className="relative rounded-[2rem] overflow-hidden shadow-[0_30px_70px_-25px_rgba(8,53,30,0.45)] border border-hairline">
            <Image
              src="/images/hero.svg"
              alt="Teak Resort Karjat — cottages, lawns and swimming pool surrounded by nature"
              width={800}
              height={500}
              priority
              className="w-full h-auto"
            />
          </div>

          {/* floating stat card (as in reference design) */}
          <div className="absolute -bottom-6 -left-2 sm:left-6 bg-white rounded-2xl border border-hairline shadow-[0_16px_40px_-12px_rgba(12,31,20,0.25)] px-5 py-4 flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-xl bg-teak-50 border border-teak-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-teak-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </span>
            <div>
              <p className="text-xl font-extrabold text-ink leading-none">650+</p>
              <p className="text-xs text-bodytext mt-1">Guest event capacity</p>
            </div>
          </div>

          <div className="orb orb-md float-med -top-6 -right-4 hidden sm:block" />
        </div>
      </div>
    </section>
  );
}