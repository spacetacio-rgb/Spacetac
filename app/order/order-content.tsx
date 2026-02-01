"use client";

import { useSearchParams } from "next/navigation";

export default function OrderPage() {
  const searchParams = useSearchParams();

  const game = searchParams.get("game");
  const account = searchParams.get("account");
  const price = searchParams.get("price");
  const emailBody = `
Hello SpaceTAC,

I want to purchase the following account:

Game: ${game}
Account: ${account}
`;

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">
      {/* HEADER */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-purple-500">
          Order Summary
        </h1>
        <p className="text-gray-400 mt-3">
          Review your selected account and contact us to complete your purchase.
        </p>
      </header>

      {/* ORDER CARD */}
      <div className="max-w-3xl mx-auto rounded-xl border border-purple-600 bg-zinc-900 p-6 space-y-6">
        <div className="space-y-3">
          <p className="text-sm text-gray-400">Game</p>
          <p className="text-lg font-semibold text-white capitalize">
            {game || "—"}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-gray-400">Account</p>
          <p className="text-lg font-semibold text-white">
            {account || "—"}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-gray-400">Price</p>
          <p className="text-2xl font-bold text-white">
            {price || "—"}
          </p>
        </div>

        {/* NOTICE */}
        <div className="rounded-lg bg-black border border-gray-800 p-4 text-sm text-gray-400">
          After contacting us, you’ll receive full account details and delivery
          instructions. Delivery is manual to ensure safety and accuracy.
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <a
            href={`mailto:spacetac.io@gmail.com?subject=Account Order&body=${encodeURIComponent(
            emailBody
          )}`}
            className="rounded-lg bg-zinc-800 hover:bg-zinc-700 px-6 py-3 text-center"
          >
            📧 Contact via Email
          </a>

          <div className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg transition-colors duration-200 text-white">
             💬 DM on Discord: <span className="font-semibold">space_tac</span>
         </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="mt-20 border-t border-gray-800 pt-8 text-center text-gray-400">
        <p className="mb-4">
          © {new Date().getFullYear()} SpaceTAC. All rights reserved.
        </p>

        <div className="flex justify-center gap-6">
          <a href="/" className="hover:text-white">
            Home
          </a>
          <a href="#top" className="hover:text-white">
            Back to Top
          </a>
        </div>
      </footer>
    </main>
  );
}