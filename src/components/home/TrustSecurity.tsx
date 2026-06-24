const trustItems = [
  {
    title: "Verified Businesses",
    description:
      "All businesses undergo identity and business verification."
  },
  {
    title: "Trade Protection",
    description:
      "Structured transaction workflows reduce counterparty risk."
  },
  {
    title: "Supply Chain Visibility",
    description:
      "Track procurement, production and delivery milestones."
  },
  {
    title: "Cross-Border Ready",
    description:
      "Built for African regional and international trade."
  }
];

export default function TrustSection() {
  return (
    <section className="bg-zinc-950 text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-red-500">
            Trust & Security
          </p>

          <h2 className="text-6xl font-black mt-4">
            Trade With Confidence
          </h2>

          <p className="text-zinc-400 mt-6 max-w-3xl mx-auto">
            Designed to help buyers, manufacturers,
            distributors and investors collaborate
            with greater transparency and trust.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="border border-zinc-800 p-8 bg-black"
            >
              <h3 className="text-xl font-bold">
                {item.title}
              </h3>

              <p className="text-zinc-400 mt-4">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}