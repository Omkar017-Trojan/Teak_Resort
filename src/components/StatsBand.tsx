const stats = [
  { value: "40+", label: "Rooms & Cottages" },
  { value: "650+", label: "Event Capacity" },
  { value: "4.5★", label: "Guest Rating" },
  { value: "1,168", label: "Google Reviews" },
];

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-forest">
      {/* subtle leaf watermark */}
      <svg
        className="absolute right-0 top-0 h-full opacity-[0.07] text-teak-300"
        viewBox="0 0 400 200"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M330 20c-90 10-140 60-160 120 60-30 130-70 170-130-40 40-90 80-130 110 70-30 120-70 150-110-30 30-70 70-110 100 60-30 100-60 130-90-20 20-50 50-80 80 40-30 70-50 90-70-10 20-30 40-50 60l-90 60z" />
      </svg>
      <div className="orb orb-sm float-med top-8 left-[10%] opacity-60" />
      <div className="orb orb-md float-slow bottom-6 right-[8%] opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            A Resort Made For{" "}
            <span className="text-teak-400">Memories.</span>
          </h2>
          <p className="mt-4 text-teak-100/80 max-w-md leading-relaxed">
            From quiet poolside mornings to grand celebrations — Teak Resort
            brings together space, nature and service in one destination.
          </p>
          <a href="#contact" className="btn btn-outline-light mt-7">
            Plan Your Visit
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="text-3xl md:text-[2rem] font-extrabold text-white leading-none">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-teak-200">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}