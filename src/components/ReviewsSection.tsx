const reviews = [
  {
    text: "Absolutely breathtaking experience! The rooms are beautiful, the food is amazing, and the vibe of this place is superb. Will definitely return.",
    name: "Vedika Mandalkar",
    tag: "Google review",
  },
  {
    text: "The rooms are super clean, food is amazing, the vibe of this place is superb. Location is fantastic with great service and staff.",
    name: "Sharang Anaokar",
    tag: "Google review",
  },
  {
    text: "Perfect for our family getaway — kids loved the pool, the garden is beautiful and the staff took great care of us throughout.",
    name: "Aarti P.",
    tag: "Google review",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-teak-500" aria-label="5 star rating">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.077 10.1c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">Guest Reviews</span>
        <h2 className="section-title mt-5">What Our Guests Say</h2>
        <span className="section-rule" />
        <p className="section-sub">
          A 4.5-star average across 1,168 reviews — here&#8217;s a taste of what
          guests tell us.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <figure key={r.name} className="card card-hover p-7 flex flex-col">
              <svg className="w-8 h-8 text-teak-200 -mb-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <blockquote className="text-[15px] text-bodytext leading-relaxed flex-1 mt-3">
                {r.text}
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-hairline flex items-center justify-between">
                <div>
                  <p className="font-bold text-ink text-sm">{r.name}</p>
                  <p className="text-xs text-bodytext">{r.tag}</p>
                </div>
                <Stars />
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.google.com/travel/hotels/s/4r4uCf79WNr8Gr376"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Read all 1,168 Google reviews
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}