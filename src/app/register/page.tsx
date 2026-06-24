export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-24">

        <h1 className="text-5xl font-black mb-10">
          Register Your Business
        </h1>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Business Name"
            className="w-full p-4 bg-zinc-900 border border-zinc-800"
          />

          <select
            aria-label="Business Type"
            className="w-full p-4 bg-zinc-900 border border-zinc-800"
          >
            <option>Select Business Type</option>
            <option>Buyer</option>
            <option>Manufacturer</option>
            <option>Distributor</option>
            <option>Investor</option>
            <option>Logistics Provider</option>
          </select>

          <input
            type="text"
            placeholder="Country"
            className="w-full p-4 bg-zinc-900 border border-zinc-800"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 bg-zinc-900 border border-zinc-800"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-4 bg-zinc-900 border border-zinc-800"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 bg-zinc-900 border border-zinc-800"
          />

          <button
            className="w-full bg-red-600 py-4 font-semibold"
          >
            Create Account
          </button>

        </div>

      </div>
    </main>
  );
}