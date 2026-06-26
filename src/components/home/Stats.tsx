export default function Statistics() {
  const stats = [
    {
      value: "2",
      label: "Strategic Partners",
    },
    {
      value: "2",
      label: "Verified Manufacturers",
    },
    {
      value: "1",
      label: "Open RFQ",
    },
    {
      value: "3",
      label: "Countries Connected",
    },
  ];

  return (
    <section className="bg-zinc-950 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item) => (

            <div
              key={item.label}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center"
            >

              <h2 className="text-5xl font-black text-red-600">
                {item.value}
              </h2>

              <p className="text-zinc-400 mt-4">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}