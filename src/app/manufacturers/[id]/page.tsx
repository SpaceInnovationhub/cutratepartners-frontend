import Link from "next/link";

async function getManufacturer(id: string) {
  const res = await fetch(
    `http://localhost:3001/manufacturers/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Manufacturer not found");
  }

  return res.json();
}

export default async function ManufacturerProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const manufacturer =
    await getManufacturer(id);

  return (
    <main className="min-h-screen bg-black text-white">

      <section className="max-w-6xl mx-auto px-6 py-20">

        {manufacturer.isPartner && (
          <span className="bg-yellow-600 px-4 py-2 rounded-full">
            Strategic Partner
          </span>
        )}

        <h1 className="text-6xl font-black mt-6 mb-4">
          {manufacturer.companyName}
        </h1>

        <p className="text-xl text-zinc-400">
          {manufacturer.country}
        </p>

        <p className="text-red-500 mb-10">
          {manufacturer.industry}
        </p>

        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-zinc-900 p-8">
            <h2 className="text-2xl font-bold mb-6">
              Company Overview
            </h2>

            <p>
              {manufacturer.description}
            </p>
          </div>

          <div className="bg-zinc-900 p-8">
            <h2 className="text-2xl font-bold mb-6">
              Manufacturing Details
            </h2>

            <div className="space-y-4">

              <p>
                <strong>Factory Capacity:</strong>{" "}
                {manufacturer.factoryCapacity}
              </p>

              <p>
                <strong>Export Markets:</strong>{" "}
                {manufacturer.exportMarkets}
              </p>

              <p>
                <strong>Certifications:</strong>{" "}
                {manufacturer.certifications}
              </p>

              <p>
                <strong>Contact:</strong>{" "}
                {manufacturer.contactPerson}
              </p>

            </div>
          </div>

        </div>

        {manufacturer.website && (
          <Link
            href={manufacturer.website}
            target="_blank"
            className="inline-block mt-10 bg-red-600 px-6 py-4"
          >
            Visit Website
          </Link>
        )}

      </section>

    </main>
  );
}