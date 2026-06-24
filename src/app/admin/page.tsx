async function getStats() {
  const res = await fetch(
    "http://localhost:3001/admin/dashboard",
    { cache: "no-store" }
  );

  return res.json();
}

async function getManufacturers() {
  const res = await fetch(
    "http://localhost:3001/admin/manufacturers",
    { cache: "no-store" }
  );

  return res.json();
}

async function getRfqs() {
  const res = await fetch(
    "http://localhost:3001/admin/rfqs",
    { cache: "no-store" }
  );

  return res.json();
}

async function getQuotes() {
  const res = await fetch(
    "http://localhost:3001/admin/quotes",
    { cache: "no-store" }
  );

  return res.json();
}

export default async function AdminPage() {
  const stats = await getStats();
  const manufacturers = await getManufacturers();
  const rfqs = await getRfqs();
  const quotes = await getQuotes();

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-black mb-10">
          Admin Dashboard
        </h1>

        <div className="grid md:grid-cols-4 gap-6 mb-12">

          <div className="bg-zinc-900 p-6">
            <h2 className="text-4xl font-bold text-red-600">
              {stats.manufacturers}
            </h2>
            <p>Manufacturers</p>
          </div>

          <div className="bg-zinc-900 p-6">
            <h2 className="text-4xl font-bold text-red-600">
              {stats.rfqs}
            </h2>
            <p>RFQs</p>
          </div>

          <div className="bg-zinc-900 p-6">
            <h2 className="text-4xl font-bold text-red-600">
              {stats.users}
            </h2>
            <p>Users</p>
          </div>

          <div className="bg-zinc-900 p-6">
            <h2 className="text-4xl font-bold text-red-600">
              {stats.quotes}
            </h2>
            <p>Quotes</p>
          </div>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="bg-zinc-900 p-6">
            <h2 className="text-xl font-bold mb-6">
              Recent Manufacturers
            </h2>

            <div className="space-y-3">
              {manufacturers.map((m: { id: string; companyName: string }) => (
                <div key={m.id}>
                  {m.companyName}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 p-6">
            <h2 className="text-xl font-bold mb-6">
              Recent RFQs
            </h2>

            <div className="space-y-3">
              {rfqs.map((r: { id: string; title: string }) => (
                <div key={r.id}>
                  {r.title}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 p-6">
            <h2 className="text-xl font-bold mb-6">
              Recent Quotes
            </h2>

            <div className="space-y-3">
              {quotes.map((q: { id: string; price: number }) => (
                <div key={q.id}>
                  ${q.price.toLocaleString()}
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>
    </main>
  );
}