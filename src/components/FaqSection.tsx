const faqs = [
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in starts at 1:00 PM and check-out is by 10:00 AM. Early check-in is subject to availability — ask us on WhatsApp.",
  },
  {
    q: "How do I book a room?",
    a: "Tap any ‘Enquire on WhatsApp’ button on this site. You’ll land in a chat with a pre-filled message — we’ll share availability and rates instantly.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Free cancellation is available on most bookings. Exact terms depend on the package and season, and are confirmed before any advance payment.",
  },
  {
    q: "Is breakfast included?",
    a: "Breakfast is included in all packages listed here. If you book a room-only rate, breakfast can be added at the restaurant.",
  },
  {
    q: "Is parking available?",
    a: "Yes — free self-parking for all guests, right on the property.",
  },
  {
    q: "Are pets allowed?",
    a: "No, pets are not permitted at the resort.",
  },
  {
    q: "Is the resort child-friendly?",
    a: "Absolutely. We have a separate kids’ pool, lawn games, and family rooms. Children of all ages are welcome.",
  },
  {
    q: "Can you host weddings and events?",
    a: "Yes — our lawns and banquet spaces host up to 650 guests, including destination weddings, pre-wedding functions and corporate events.",
  },
];

export function FaqSection() {
  const colA = faqs.filter((_, i) => i % 2 === 0);
  const colB = faqs.filter((_, i) => i % 2 === 1);

  const renderFaq = (f: { q: string; a: string }) => (
    <details key={f.q} className="faq-item">
      <summary>
        <span>{f.q}</span>
        <svg className="faq-plus w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </summary>
      <p className="mt-3 text-sm text-bodytext leading-relaxed">{f.a}</p>
    </details>
  );

  return (
    <section id="faq" className="py-20 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mx-auto flex w-fit">FAQ</span>
        <h2 className="section-title mt-5">Frequently Asked Questions</h2>
        <span className="section-rule" />
        <p className="section-sub">
          Quick answers so you don’t need to message us for the basics.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-4 md:gap-5">
          <div className="space-y-4">{colA.map(renderFaq)}</div>
          <div className="space-y-4">{colB.map(renderFaq)}</div>
        </div>
      </div>
    </section>
  );
}