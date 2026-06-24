const deals = [
  {
    title: "250W Solar Panels",
    save: "21%",
    price: "$54/unit",
    progress: 72,
  },
  {
    title: "HDPE Industrial Drums",
    save: "32%",
    price: "$19/drum",
    progress: 84,
  },
  {
    title: "PET Pellets",
    save: "24%",
    price: "$1,080/MT",
    progress: 61,
  },
];

export default function GroupBuying() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <p className="text-red-600 uppercase tracking-widest">
            Group Buying
          </p>

          <h2 className="text-6xl font-black mt-4">
            Pool Your Purchasing Power
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {deals.map((deal) => (
            <div
              key={deal.title}
              className="border border-zinc-800 bg-zinc-950"
            >
              <div className="h-56 bg-zinc-800" />

              <div className="p-6">

                <div className="inline-block bg-red-600 px-3 py-1 text-sm">
                  SAVE {deal.save}
                </div>

                <h3 className="text-2xl font-bold mt-5">
                  {deal.title}
                </h3>

                <div className="text-red-500 text-3xl font-bold mt-4">
                  {deal.price}
                </div>

                <div className="mt-6 h-2 bg-zinc-800">
                  <div
                    className="bg-green-500 h-full"
                    style={{
                      width: `${deal.progress}%`,
                    }}
                  />
                </div>

                <button className="mt-8 border border-red-600 text-red-500 w-full py-4">
                  Join Group Buy
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}