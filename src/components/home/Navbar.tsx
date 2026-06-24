import Link from "next/link";

export default function Navbar() {
  return (
    <>
      {/* Top Information Bar */}
      <div className="bg-red-600 text-white">
        <div className="max-w-7xl mx-auto h-11 px-6 flex items-center justify-between">

          <div className="text-sm font-medium">
            Africa&apos;s #1 Digital Supply Chain Platform
          </div>

          <div className="flex items-center gap-6 text-sm">

            <span className="cursor-pointer hover:text-zinc-200">
              EN
            </span>

            <span className="cursor-pointer hover:text-zinc-200">
              FR
            </span>

            <Link
              href="/help-center"
              className="hover:text-zinc-200 transition"
            >
              Help Center
            </Link>

            <Link
              href="/contact"
              className="hover:text-zinc-200 transition"
            >
              Contact
            </Link>

            <Link
              href="/about"
              className="hover:text-zinc-200 transition"
            >
              About Us
            </Link>

          </div>

        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-black border-b border-zinc-800">
        <div className="max-w-[1600px] mx-auto px-6">

          <div className="h-24 flex items-center justify-between">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-4 flex-shrink-0"
            >
              <div className="w-10 h-10 rounded bg-red-600 flex items-center justify-center text-white font-black">
                CP
              </div>

              <div>
                <div className="font-black text-white text-xl leading-none">
                  CUTRATE PARTNERS
                </div>

                <div className="text-xs text-zinc-500">
                  Digital Supply Chain Platform
                </div>
              </div>
            </Link>

            {/* Navigation */}
            <div className="hidden xl:flex items-center gap-10 text-white text-base mx-10">

              <Link href="/marketplace">Marketplace</Link>
              
              <Link href="/rfq">RFQs</Link>
              
              <Link href="/manufacturers">
                Manufacturers
              </Link>

              <Link href="/procurement">Procurement</Link>

              <Link href="/group-buying">Group Buying</Link>

              <Link href="/investors">Investors</Link>

              <Link href="/logistics">Logistics</Link>

              <Link href="/distributors">Distributors</Link>


            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4 flex-shrink-0">

              <Link href="/login">
                <button className="border border-zinc-700 px-6 py-3 text-white">
                  Login
                </button>
              </Link>

              <Link href="/register">
                <button className="bg-red-600 px-6 py-3 text-white">
                  Register Free
                </button>
              </Link>
              <Link href="/buyer">
                Buyer Dashboard
              </Link>

              <Link href="/manufacturer">
                Manufacturer Dashboard
              </Link>

              <Link href="/admin">
                Admin
              </Link>

            </div>

          </div>

        </div>
      </nav>    
    </>
  );
}