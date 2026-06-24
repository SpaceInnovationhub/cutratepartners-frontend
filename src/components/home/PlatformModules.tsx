const modules = [
  {
    title: "Procurement",
    description:
      "Connect buyers with manufacturers and suppliers.",
  },
  {
    title: "Manufacturing",
    description:
      "Showcase verified African factories.",
  },
  {
    title: "Warehousing",
    description:
      "Storage and inventory visibility.",
  },
  {
    title: "Logistics",
    description:
      "Track shipments and deliveries.",
  },
  {
    title: "Group Buying",
    description:
      "Pool demand for lower prices.",
  },
  {
    title: "Investment",
    description:
      "Discover manufacturing opportunities.",
  },
];

export default function PlatformModules() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold">
            Platform Modules
          </h2>

          <p className="text-zinc-400 mt-4">
            Everything needed to power African trade.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {modules.map((module) => (
            <div
              key={module.title}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:border-red-600 transition"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {module.title}
              </h3>

              <p className="text-zinc-400">
                {module.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}