export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <div className="max-w-5xl mx-auto px-6 py-24">

        <h1 className="text-6xl font-black">
          Contact Us
        </h1>

        <form className="mt-12 space-y-6">

          <input
            placeholder="Full Name"
            className="w-full p-4 bg-zinc-900"
          />

          <input
            placeholder="Email"
            className="w-full p-4 bg-zinc-900"
          />

          <textarea
            rows={6}
            placeholder="Message"
            className="w-full p-4 bg-zinc-900"
          />

          <button className="bg-red-600 px-8 py-4">
            Send Message
          </button>

        </form>

      </div>

    </main>
  );
}