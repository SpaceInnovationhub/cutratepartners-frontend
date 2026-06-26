const activities = [
  {
    title: "Lagos Textile Mills",
    text: "Posted 500 MT cotton bale RFQ",
    tag: "Procurement",
  },
  {
    title: "Group Buy",
    text: "200 solar panel buyers joined",
    tag: "Group Buying",
  },
  {
    title: "Mombasa Port",
    text: "34 containers released",
    tag: "Logistics",
  },
  {
    title: "Investor Deal",
    text: "$4.2M cold chain expansion",
    tag: "Investment",
  },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-[850px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070')",
      }}
    >
      <div className="absolute inset-0 bg-black/85" />

      <div className="relative max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-14">

          <div>

            <div className="uppercase tracking-[5px] text-zinc-500 mb-8">
              Factories • Warehouses • Trucks • Ports • Retailers
            </div>

            <h1 className="font-black leading-[0.9]">

              <div className="text-6xl lg:text-7xl text-white">
                Connecting Global
              </div>

              <div className="text-6xl lg:text-7xl text-red-600 mt-2">
                Manufacturers
              </div>

              <div className="text-6xl lg:text-7xl text-white mt-2">
                To African Buyers
              </div>

            </h1>

            <p className="mt-10 text-zinc-300 text-xl max-w-xl">
              Source directly from verified manufacturers, submit RFQs,
              negotiate factory pricing, and scale procurement 
              across Africa through one trusted digital platform.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-red-600 px-8 py-4">
                Explore Marketplace
              </button>

              <button className="border border-zinc-700 px-8 py-4">
                Become a Manufacturer
              </button>

              <button className="bg-white text-black px-8 py-4">
                Request a Quote
              </button>
            </div>
          </div>

          <div className="backdrop-blur bg-white/5 border border-white/10 p-8">

            <h3 className="uppercase text-zinc-400 tracking-wider mb-8">
              Live Platform Activity
            </h3>

            <div className="space-y-4">
              {activities.map((item) => (
                <div
                  key={item.title}
                  className="border border-white/10 p-5 bg-black/20"
                >
                  <h4 className="font-semibold">
                    {item.title}
                  </h4>

                  <p className="text-zinc-400 mt-2">
                    {item.text}
                  </p>

                  <span className="inline-block mt-3 bg-red-600 text-xs px-3 py-1">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-green-400">
              ● 0 users active now
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}