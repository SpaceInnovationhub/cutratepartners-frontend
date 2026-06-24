"use client";

import { useState } from "react";

export default function CreateRFQPage() {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [quantity, setQuantity] = useState("");
const [country, setCountry] = useState("");
const [loading, setLoading] = useState(false);
const [productName, setProductName] = useState("");

const submitRFQ = async (
    e: React.FormEvent,
    ) => {
    e.preventDefault();

    try {
        setLoading(true);

        const response = await fetch(
        "http://localhost:3001/rfqs",
        {
            method: "POST",
            headers: {
            "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
            title,
            description,
            quantity:
                Number(quantity),
            country,
            }),
        },
        );

        if (!response.ok) {
        throw new Error(
            "Failed to create RFQ",
        );
        }

        alert(
        "RFQ submitted successfully",
        );

        setTitle("");
        setDescription("");
        setQuantity("");
        setCountry("");

    } catch (error) {
        console.error(error);

        alert(
        "Failed to submit RFQ",
        );
    } finally {
        setLoading(false);
    }
    };

    return (
      <main>
        <section>
      <form
        onSubmit={submitRFQ}
        className="space-y-6"
      >

          <div>
            <label htmlFor="productName" className="block mb-2">
              Product Name
            </label>

            <input
              id="productName"
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g. Solar Panels"
              title="Product Name"
              className="w-full bg-zinc-900 border border-zinc-800 p-4"
            />
          </div>

          <div>
            <label htmlFor="category" className="block mb-2">
              Category
            </label>

            <select
              id="category"
              title="Category"
              className="w-full bg-zinc-900 border border-zinc-800 p-4"
            >
              <option value="solar-energy">Solar Energy</option>
              <option value="food-processing">Food Processing</option>
              <option value="textiles">Textiles</option>
              <option value="steel">Steel</option>
              <option value="healthcare">Healthcare</option>
              <option value="packaging">Packaging</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label htmlFor="quantity" className="block mb-2">
                Quantity
              </label>

              <input
                id="quantity"
                type="number"
                placeholder="100"
                title="Quantity"
                className="w-full bg-zinc-900 border border-zinc-800 p-4"
              />
            </div>

            <div>
              <label htmlFor="targetPrice" className="block mb-2">
                Target Price
              </label>

              <input
                id="targetPrice"
                type="text"
                placeholder="$10,000"
                title="Target Price"
                className="w-full bg-zinc-900 border border-zinc-800 p-4"
              />
            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label htmlFor="deliveryCountry" className="block mb-2">
                Delivery Country
              </label>

              <input
                id="deliveryCountry"
                type="text"
                placeholder="Nigeria"
                title="Delivery Country"
                className="w-full bg-zinc-900 border border-zinc-800 p-4"
              />
            </div>

            <div>
              <label htmlFor="deliveryCity" className="block mb-2">
                Delivery City
              </label>

              <input
                id="deliveryCity"
                type="text"
                placeholder="Lagos"
                title="Delivery City"
                className="w-full bg-zinc-900 border border-zinc-800 p-4"
              />
            </div>

          </div>

          <div>
            <label htmlFor="description" className="block mb-2">
              Description
            </label>

            <textarea
              id="description"
              rows={6}
              placeholder="Provide details about the procurement request"
              title="Description"
              className="w-full bg-zinc-900 border border-zinc-800 p-4"
            />
          </div>

          <div>
            <label htmlFor="specUpload" className="block mb-2">
              Upload Specification
            </label>

            <input
              id="specUpload"
              type="file"
              title="Upload Specification"
              className="w-full bg-zinc-900 border border-zinc-800 p-4"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 px-10 py-4 font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Submitting..." : "Submit RFQ"}
          </button>

        </form>

          </section>
        </main>
    );
}