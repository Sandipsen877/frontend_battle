export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah Kim",
      role: "Operations Lead",
      quote:
        "We reduced manual workload by over 70% using AIFlow automation."
    },
    {
      name: "Michael Chen",
      role: "Product Director",
      quote:
        "The AI agents transformed how our teams execute repetitive processes."
    },
    {
      name: "Emma Wilson",
      role: "Growth Manager",
      quote:
        "Implementation took days, not months. Exceptional results."
    }
  ];

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <div className="text-center">
        <span className="text-[#FFC801]">
          Trusted Worldwide
        </span>

        <h2 className="mt-4 font-mono text-4xl font-bold md:text-5xl">
          Loved By Modern Teams
        </h2>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {reviews.map((review) => (
          <div
            key={review.name}
            className="rounded-3xl border border-white/10 bg-white/5 p-8"
          >
            <div className="mb-4 text-[#FFC801]">
              ★★★★★
            </div>

            <p className="text-slate-300">
              "{review.quote}"
            </p>

            <div className="mt-6">
              <h4 className="font-semibold">
                {review.name}
              </h4>

              <p className="text-sm text-slate-400">
                {review.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}