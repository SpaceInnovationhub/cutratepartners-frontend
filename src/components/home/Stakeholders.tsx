export default function Stakeholders() {
  return (
    <section className="bg-white text-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-12">
          Built For Every Stakeholder
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="border p-8">
            <h3 className="text-2xl font-bold">Buyer</h3>
            <p className="mt-4">
              Access verified manufacturers and issue RFQs.
            </p>
          </div>

          <div className="border p-8">
            <h3 className="text-2xl font-bold">Manufacturer</h3>
            <p className="mt-4">
              Showcase production capacity and receive leads.
            </p>
          </div>

          <div className="border p-8">
            <h3 className="text-2xl font-bold">Investor</h3>
            <p className="mt-4">
              Discover manufacturing and logistics opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}