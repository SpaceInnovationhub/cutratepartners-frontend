const activities = [
  {
    title: "London Juice Factory Ltd",
    description: "Strategic Manufacturing Partner - United Kingdom",
    tag: "Strategic Partner",
  },

  {
    title: "LONGi Green Energy",
    description: "Verified Solar Manufacturer - China",
    tag: "Verified",
  },

  {
    title: "Solar Panels Procurement",
    description: "500 Monocrystalline Solar Panels Required",
    tag: "Open RFQ",
  },
];

export default function ActivityFeed() {
  return (
    <section className="bg-zinc-950 py-20">
      <div className="container mx-auto px-6">

        <div className="mb-10">
          <h2 className="text-4xl font-bold">
            Live Platform Activity
          </h2>

          <p className="text-zinc-400 mt-3">
            Real-time supply chain transactions across Africa.
          </p>
        </div>

        <div className="grid gap-4">
          {activities.map((activity) => (
            <div
              key={activity.title}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
            >
              <div className="flex justify-between">
                <h3 className="font-semibold">
                  {activity.title}
                </h3>

                <span className="text-sm text-zinc-500">
                  {activity.tag}
                </span>
              </div>

              <p className="mt-2 text-zinc-400">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}