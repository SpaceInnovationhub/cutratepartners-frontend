const activities = [
  {
    title: "RFQ Posted",
    desc: "Buyer from Lagos requested 50 tons of steel rods",
    time: "2 minutes ago",
  },
  {
    title: "Quote Submitted",
    desc: "Manufacturer from Aba responded",
    time: "5 minutes ago",
  },
  {
    title: "Investor Interest",
    desc: "UK investor viewed opportunity",
    time: "11 minutes ago",
  },
  {
    title: "Group Buy Started",
    desc: "300 businesses joined fertilizer purchase",
    time: "18 minutes ago",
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
                  {activity.time}
                </span>
              </div>

              <p className="mt-2 text-zinc-400">
                {activity.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}