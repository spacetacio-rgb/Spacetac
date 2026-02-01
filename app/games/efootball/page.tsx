"use client";

import { useState } from "react";

export default function EfootballPage() {
  const accounts = [
  {
      name: "eFootball Prestige XI",
      teamStrength: 3200,
      specialPlayers: 10,
      epicPlayers: 28,
      standardPlayers: 88,
      price: "$480",
      available: true,
    },
    {
      name: "eFootball Prime Legends",
      teamStrength: 3225,
      specialPlayers: 12,
      epicPlayers: 30,
      standardPlayers: 90,
      price: "$520",
      available: true,
    },
    {
      name: "eFootball Elite Attackers",
      teamStrength: 3250,
      specialPlayers: 14,
      epicPlayers: 32,
      standardPlayers: 92,
      price: "$580",
      available: true,
    },
    {
      name: "eFootball Tactical Force",
      teamStrength: 3275,
      specialPlayers: 15,
      epicPlayers: 34,
      standardPlayers: 94,
      price: "$620",
      available: true,
    },
    {
      name: "eFootball Supreme XI",
      teamStrength: 3300,
      specialPlayers: 16,
      epicPlayers: 35,
      standardPlayers: 96,
      price: "$680",
      available: true,
    },
    {
      name: "eFootball Victory Squad",
      teamStrength: 3320,
      specialPlayers: 14,
      epicPlayers: 36,
      standardPlayers: 98,
      price: "$640",
      available: true,
    },
    {
      name: "eFootball Champions League",
      teamStrength: 3340,
      specialPlayers: 18,
      epicPlayers: 38,
      standardPlayers: 100,
      price: "$720",
      available: true,
    },
    {
      name: "eFootball Powerhouse",
      teamStrength: 3360,
      specialPlayers: 17,
      epicPlayers: 37,
      standardPlayers: 102,
      price: "$700",
      available: true,
    },
    {
      name: "eFootball Mastery Eleven",
      teamStrength: 3380,
      specialPlayers: 19,
      epicPlayers: 39,
      standardPlayers: 104,
      price: "$760",
      available: true,
    },
    {
      name: "eFootball Pro Elite XI",
      teamStrength: 3400,
      specialPlayers: 20,
      epicPlayers: 40,
      standardPlayers: 106,
      price: "$800",
      available: true,
    },
    // (rest unchanged)
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const filteredAccounts = accounts.filter((account) =>
    account.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">
      {/* HEADER */}
      <header className="max-w-6xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-purple-500">
          eFootball Accounts
        </h1>
        <p className="text-gray-400 mt-3">
          Verified eFootball accounts with established squads and progression.
        </p>
      </header>

      {/* ACCOUNT TIER EXPLANATION */}
      <section className="max-w-5xl mx-auto mb-12 rounded-xl border border-zinc-700 bg-zinc-900/40 p-6 text-sm text-gray-300">
        <h2 className="text-lg font-semibold text-white mb-3">
          Account Breakdown
        </h2>
        <ul className="space-y-2">
          <li>
            <span className="text-white font-medium">Special Players:</span>{" "}
            Featured, legendary, or limited-signing players that significantly
            boost squad quality and value.
          </li>
          <li>
            <span className="text-white font-medium">Epic Players:</span>{" "}
            High-tier players with strong stats, usually from premium packs or
            events.
          </li>
          <li>
            <span className="text-white font-medium">Standard Players:</span>{" "}
            Core squad depth players used for rotations, tactics, and overall
            team balance.
          </li>
          <li>
            <span className="text-white font-medium">Team Strength:</span>{" "}
            Overall squad rating based on player quality, upgrades, and chemistry.
          </li>
        </ul>
      </section>

      {/* SEARCH BAR */}
      <div className="max-w-4xl mx-auto mb-12">
        <input
          type="text"
          placeholder="Search account by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-purple-600 bg-black px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
        />
      </div>

      {/* ACCOUNT GRID */}
      <div className="grid gap-6 md:grid-cols-3">
        {filteredAccounts.length === 0 && (
          <p className="text-gray-400">No accounts found.</p>
        )}

        {filteredAccounts.map((account, index) => (
          <div
            key={index}
            className="rounded-xl border border-zinc-500 bg-black p-4 flex flex-col justify-between"
          >
            <h3 className="mb-2 text-lg font-semibold text-gray-200">
              {account.name}
            </h3>

            {account.teamStrength && (
              <p className="text-sm text-gray-300">
                Team Strength:{" "}
                <span className="text-white">{account.teamStrength}</span>
              </p>
            )}

            <p className="text-sm text-gray-300">
              Special Players:{" "}
              <span className="text-white">{account.specialPlayers}</span>
            </p>

            <p className="text-sm text-gray-300">
              Epic Players:{" "}
              <span className="text-white">{account.epicPlayers}</span>
            </p>

            <p className="text-sm text-gray-300">
              Standard Players:{" "}
              <span className="text-white">{account.standardPlayers}</span>
            </p>

            <p className="mt-3 text-xl font-bold">{account.price}</p>

            <div className="mt-4 flex flex-col items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  account.available
                    ? "bg-green-600/20 text-green-400"
                    : "bg-red-600/20 text-red-400"
                }`}
              >
                {account.available ? "Available" : "Sold"}
              </span>

              {account.available && (
                <a
                  href={`/order?game=efootball&account=${encodeURIComponent(
                    account.name
                  )}&price=${account.price}`}
                  className="rounded-lg bg-purple-600 px-6 py-2 text-sm hover:bg-purple-700"
                >
                  Buy Account
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}