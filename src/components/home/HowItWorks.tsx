const steps = [
  {
    no: "01",
    title: "Register & Verify",
    text: "Create business profile and complete KYC verification.",
  },
  {
    no: "02",
    title: "Discover & Connect",
    text: "Find manufacturers and submit RFQs.",
  },
  {
    no: "03",
    title: "Transact Securely",
    text: "Execute contracts and manage payments.",
  },
  {
    no: "04",
    title: "Ship & Track",
    text: "Track cargo from source to destination.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white text-black py-28">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-6xl font-black mb-20">
          Designed For African Trade
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {steps.map((step) => (
            <div key={step.no}>
              <div className="text-red-200 text-8xl font-black">
                {step.no}
              </div>

              <h3 className="font-bold text-2xl mt-5">
                {step.title}
              </h3>

              <p className="mt-4 text-zinc-600">
                {step.text}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}