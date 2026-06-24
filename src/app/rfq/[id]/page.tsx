type Quote = {
  id: string;
  price: number;
  leadTime: string;
};

type RFQ = {
  id: string;
  title: string;
  description: string;
  status: string;
  quantity: number;
  country: string;
  quotes?: Quote[];
};

async function getRFQ(id: string): Promise<RFQ> {
  const res = await fetch(
    `http://localhost:3001/rfqs/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("RFQ not found");
  }

  return res.json();
}

export default async function RFQPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const rfq = await getRFQ(id);

  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-5xl mx-auto px-6 py-20">

        <div className="mb-10">

          <h1 className="text-5xl font-black">
            {rfq.title}
          </h1>

          <p className="text-zinc-400 mt-4">
            {rfq.description}
          </p>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-8">

          <div className="space-y-4">

            <div>
              Quantity: {rfq.quantity}
            </div>

            <div>
              Country: {rfq.country}
            </div>

            <div>
              Status: {rfq.status}
            </div>

          </div>

        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-6">
            Quotes Received
          </h2>

          {rfq.quotes?.length ? (
            <div className="space-y-4">
              {rfq.quotes.map((quote: Quote) => (
                <div
                  key={quote.id}
                  className="bg-zinc-900 p-6 border border-zinc-800"
                >
                  <div>
                    Price:
                    <strong>
                      ${quote.price.toLocaleString()}
                    </strong>
                  </div>

                  <div>
                    Lead Time:
                    <strong>
                      {quote.leadTime}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-400">
              No quotes received yet.
            </p>
          )}
        </div>

      </section>

    </main>
  );
}