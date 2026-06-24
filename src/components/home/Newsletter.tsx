export default function Newsletter() {
  return (
    <section className="bg-red-600 py-24">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-black text-white">
          Stay Connected To African Trade Opportunities
        </h2>

        <p className="text-red-100 mt-6 text-lg">
          Get updates on manufacturers,
          procurement opportunities,
          investment projects and group buying campaigns.
        </p>

        <div className="mt-10 flex flex-col md:flex-row gap-4">

          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 text-black"
          />

          <button className="bg-black text-white px-8 py-4">
            Subscribe
          </button>

        </div>

      </div>

    </section>
  );
}