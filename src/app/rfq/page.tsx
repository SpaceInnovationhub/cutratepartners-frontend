import Link from "next/link";

type RFQ = {
  id: string;
  title: string;
  description: string;
  status: string;
  quantity: number;
  country: string;
};

async function getRFQs(): Promise<RFQ[]> {
  const res = await fetch(
    "http://localhost:3001/rfqs",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to load RFQs");
  }

  return res.json();
}

export default async function RFQsPage() {
  const rfqs = await getRFQs();

  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="mb-12">

          <h1 className="text-6xl font-black">
            Open RFQs
          </h1>

          <p className="text-zinc-400 mt-4">
            Browse procurement opportunities from buyers across Africa.
          </p>

        </div>

        <div className="grid gap-6">

          {rfqs.map((rfq: RFQ) => (
            <div
              key={rfq.id}
              className="bg-zinc-900 border border-zinc-800 p-8"
            >

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-2xl font-bold">
                    {rfq.title}
                  </h2>

                  <p className="text-zinc-400 mt-3">
                    {rfq.description}
                  </p>

                </div>

                <span className="bg-green-600 px-3 py-1 text-sm">
                  {rfq.status}
                </span>

              </div>

              <div className="mt-6 flex flex-wrap gap-6 text-zinc-300">

                <span>
                  Quantity: {rfq.quantity}
                </span>

                <span>
                  Country: {rfq.country}
                </span>

              </div>

              <div className="mt-8">

                <Link
                  href={`/rfqs/${rfq.id}`}
                  className="bg-red-600 px-6 py-3 inline-block"
                >
                  View RFQ
                </Link>

              </div>

            </div>
          ))}

        </div>

      </section>

    </main>
  );
}