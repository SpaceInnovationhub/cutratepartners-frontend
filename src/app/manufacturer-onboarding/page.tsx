"use client";

import { useState } from "react";

export default function ManufacturerOnboardingPage() {
  const [form, setForm] = useState({
    companyName: "",
    country: "",
    industry: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    factoryCapacity: "",
    certifications: "",
    exportMarkets: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitForm = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:3001/manufacturers/onboard",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to submit"
        );
      }

      alert(
        "Manufacturer submitted successfully"
      );

      setForm({
        companyName: "",
        country: "",
        industry: "",
        contactPerson: "",
        email: "",
        phone: "",
        website: "",
        factoryCapacity: "",
        certifications: "",
        exportMarkets: "",
      });

    } catch (error) {
      console.error(error);

      alert(
        "Submission failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-4xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-black mb-4">
          Manufacturer Onboarding
        </h1>

        <p className="text-zinc-400 mb-10">
          Join the CutRate Partners global
          manufacturer network.
        </p>

        <form
          onSubmit={submitForm}
          className="space-y-6"
        >

          <input
            name="companyName"
            placeholder="Company Name"
            value={form.companyName}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <input
            name="country"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <input
            name="industry"
            placeholder="Industry"
            value={form.industry}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <input
            name="contactPerson"
            placeholder="Contact Person"
            value={form.contactPerson}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <input
            name="website"
            placeholder="Website"
            value={form.website}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <input
            name="factoryCapacity"
            placeholder="Factory Capacity"
            value={form.factoryCapacity}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <textarea
            name="certifications"
            placeholder="Certifications"
            value={form.certifications}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <textarea
            name="exportMarkets"
            placeholder="Export Markets"
            value={form.exportMarkets}
            onChange={handleChange}
            className="w-full bg-zinc-900 p-4 border border-zinc-800"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 px-10 py-4 font-semibold"
          >
            {loading
              ? "Submitting..."
              : "Join Network"}
          </button>

        </form>

      </section>
    </main>
  );
}