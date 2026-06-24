import Link from "next/link";

type Manufacturer = {
  id: string | number;
  companyName: string;
  country?: string;
  industry?: string;
  isPartner?: boolean;
};

async function getManufacturers(): Promise<Manufacturer[]> {
  const res = await fetch(
    "http://localhost:3001/manufacturers",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to load manufacturers");
  }

  return res.json();
}

export default async function ManufacturersPage() {
  const manufacturers: Manufacturer[] = await getManufacturers();

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-6xl font-black mb-4">
          Manufacturers Directory
        </h1>

        <p className="text-zinc-400 mb-10">
          Verified global manufacturers and suppliers.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {manufacturers.map((m: Manufacturer) => (
            <div
              key={m.id}
              className="bg-zinc-900 border border-zinc-800 p-6"
            >
              {m.isPartner && (
                <span className="bg-yellow-600 text-xs px-3 py-1 rounded-full">
                  Strategic Partner
                </span>
              )}

              <h3 className="text-2xl font-bold mt-4">
                {m.companyName}
              </h3>

              <p className="text-zinc-400">
                {m.country}
              </p>

              <p className="text-red-500 mb-4">
                {m.industry}
              </p>

              <Link
                href={`/manufacturers/${m.id}`}
                className="inline-block bg-red-600 px-5 py-3"
              >
                View Profile
              </Link>
            </div>
          ))}

        </div>

      </section>
    </main>
  );
}