const opportunities = [
  {
    name: "West Africa Cold Chain",
    roi: "18-24%",
    raise: "$12.5M",
  },
  {
    name: "East Africa Textile Hub",
    roi: "22-28%",
    raise: "$6.8M",
  },
  {
    name: "Pan-Africa Logistics",
    roi: "15-20%",
    raise: "$20M",
  },
];

export default function Investors() {
  return (
    <section className="bg-white text-black py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">

          <p className="uppercase tracking-widest text-red-600">
            For Investors
          </p>

          <h2 className="text-6xl font-black mt-4">
            Invest In Africa&apos;s Industrial Renaissance
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {opportunities.map((opportunity) => (
            <div
              key={opportunity.name}
              className="border p-8"
            >
              <h3 className="text-2xl font-bold">
                {opportunity.name}
              </h3>

              <div className="mt-6">
                <div>
                  <span className="text-zinc-500">
                    Target ROI:
                  </span>{" "}
                  {opportunity.roi}
                </div>

                <div className="mt-2">
                  <span className="text-zinc-500">
                    Raise:
                  </span>{" "}
                  {opportunity.raise}
                </div>
              </div>

              <button className="bg-black text-white w-full mt-8 py-4">
                View Deal Details
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}