export default function BuyerDashboard() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-black mb-10">
          Buyer Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-zinc-900 p-6">
            <h2 className="text-4xl font-bold text-red-600">
              0
            </h2>
            <p>My RFQs</p>
          </div>

          <div className="bg-zinc-900 p-6">
            <h2 className="text-4xl font-bold text-red-600">
              0
            </h2>
            <p>Quotes Received</p>
          </div>

          <div className="bg-zinc-900 p-6">
            <h2 className="text-4xl font-bold text-red-600">
              0
            </h2>
            <p>Completed Orders</p>
          </div>

        </div>

      </section>
    </main>
  );
}