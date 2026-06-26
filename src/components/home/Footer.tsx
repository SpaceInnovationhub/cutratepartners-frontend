export default function Footer() {
  return (
    <footer className="bg-black text-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-12">

          <div>
            <h3 className="text-2xl font-black">
              CUTRATE PARTNERS
            </h3>

            <p className="text-zinc-500 mt-4">
              Africa&apos;s Digital Supply Chain Platform.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Platform
            </h4>

            <ul className="space-y-3 text-zinc-400">
              <li>Marketplace</li>
              <li>Manufacturers</li>
              <li>Procurement</li>
              <li>Group Buying</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Company
            </h4>

            <ul className="space-y-3 text-zinc-400">
              <li>About Us</li>
              <li>Investors</li>
              <li>Contact</li>
              <li>Careers</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">
              Legal
            </h4>

            <ul className="space-y-3 text-zinc-400">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Compliance</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-zinc-800 mt-16 pt-8 text-zinc-500">
          © 2026 Cutrate Partners. All rights reserved.
          Built with ❤️ by <a href="https://www.linkedin.com/in/naira360-cloud-technologies-ltd/" className="text-red-600">Naira Technologies</a>.
        </div>

      </div>

    </footer>
  );
}