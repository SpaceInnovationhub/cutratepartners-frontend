export default function Stats() {
  return (
    <section className="bg-zinc-950 border-y border-zinc-800">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-5 text-center">

          <div>
            <h3 className="text-5xl font-black">2+</h3>
            <p className="text-zinc-500 mt-2">
              Registered Businesses
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-black">2+</h3>
            <p className="text-zinc-500 mt-2">
              African Nations
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-black"> $0+</h3>
            <p className="text-zinc-500 mt-2">
              Trade Value
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-black">1+</h3>
            <p className="text-zinc-500 mt-2">
              Verified Global Factories
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-black">1%</h3>
            <p className="text-zinc-500 mt-2">
              Resolution Rate
            </p>
          </div>

        </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
          <a
            href="/manufacturer-onboarding"
            className="bg-red-600 p-6 text-center font-bold"
          >
            Add Manufacturer
          </a>

          <a
            href="/rfqs/create"
            className="bg-zinc-800 p-6 text-center font-bold"
          >
            Create RFQ
          </a>

          <a
            href="/manufacturers"
            className="bg-zinc-800 p-6 text-center font-bold"
          >
            View Directory
          </a>
        </div>
      </div>

    </section>
  );
}