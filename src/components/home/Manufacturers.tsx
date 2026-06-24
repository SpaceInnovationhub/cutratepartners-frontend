interface Manufacturer {
  country: string;
  name: string;
  sector: string;
  rating: string;
  moq: string;
  leadTime: string;
}

const manufacturers: Manufacturer[] = [
  {
    country: "Nigeria",
    name: "Lagos Textile Industries",
    sector: "Textiles & Apparel",
    rating: "4.9",
    moq: "500 Units",
    leadTime: "14 Days",
  },
  {
    country: "Kenya",
    name: "Nairobi Steel Works",
    sector: "Metal Fabrication",
    rating: "4.8",
    moq: "1 MT",
    leadTime: "21 Days",
  },
  {
    country: "Ghana",
    name: "Accra Agro Processing",
    sector: "Food & Agro",
    rating: "4.7",
    moq: "200 KG",
    leadTime: "7 Days",
  },
];

export default function Manufacturers() {
  return (
    <section className="bg-white text-black py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <p className="text-red-600 uppercase tracking-widest">
            Featured Manufacturers
          </p>

          <h2 className="text-6xl font-black mt-4">
            Verified Global Factories
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {manufacturers.map((manufacturer: Manufacturer) => (
            <div
              key={manufacturer.name}
              className="border border-zinc-200 bg-white"
            >
              <div className="h-60 bg-zinc-300" />

              <div className="p-6">

                <div className="text-sm text-zinc-500">
                  {manufacturer.country}
                </div>

                <h3 className="text-2xl font-bold mt-2">
                  {manufacturer.name}
                </h3>

                <p className="text-red-600 mt-2">
                  {manufacturer.sector}
                </p>

                <div className="mt-4">
                  ⭐ {manufacturer.rating}
                </div>

                <div className="flex justify-between mt-6 text-sm">
                  <div>
                    <div className="text-zinc-500">MOQ</div>
                    <div>{manufacturer.moq}</div>
                  </div>

                  <div>
                    <div className="text-zinc-500">
                      Lead Time
                    </div>
                    <div>{manufacturer.leadTime}</div>
                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}