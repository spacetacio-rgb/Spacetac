"use client";

import { useState } from "react";

export default function CodmPage() {
  const accounts = [
   
 {
      name: "ShadowStrike",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 12,
      mythicGuns: 3,
      legendarySkins: 6,
      mythicSkins: 1,
      epicSkins: 12,
      price: "$180",
      available: true
    },
    {
      name: "IronFist",
      rank: "Master",
      level: 200,
      region: "USA",
      legendaryGuns: 20,
      mythicGuns: 4,
      legendarySkins: 8,
      mythicSkins: 2,
      epicSkins: 15,
      price: "$250",
      available: true
    },
    {
      name: "NightHunter",
      rank: "Legendary",
      level: 200,
      region: "Europe",
      legendaryGuns: 35,
      mythicGuns: 7,
      legendarySkins: 9,
      mythicSkins: 3,
      epicSkins: 18,
      price: "$400",
      available: true
    },
    {
      name: "GhostBlade",
      rank: "Pro",
      level: 180,
      region: "USA",
      legendaryGuns: 10,
      mythicGuns: 2,
      legendarySkins: 5,
      mythicSkins: 1,
      epicSkins: 10,
      price: "$120",
      available: true
    },
    {
      name: "SilverWolf",
      rank: "Legendary",
      level: 200,
      region: "Asia",
      legendaryGuns: 100,
      mythicGuns: 20,
      legendarySkins: 12,
      mythicSkins: 4,
      epicSkins: 20,
      price: "$800",
      available: true
    },
    {
      name: "CrimsonFang",
      rank: "Master",
      level: 160,
      region: "USA",
      legendaryGuns: 15,
      mythicGuns: 3,
      legendarySkins: 6,
      mythicSkins: 1,
      epicSkins: 12,
      price: "$150",
      available: true
    },
    {
      name: "BlazeRider",
      rank: "Pro",
      level: 110,
      region: "USA",
      legendaryGuns: 8,
      mythicGuns: 1,
      legendarySkins: 5,
      mythicSkins: 0,
      epicSkins: 8,
      price: "$70",
      available: true
    },
    {
      name: "SteelViper",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 120,
      mythicGuns: 18,
      legendarySkins: 10,
      mythicSkins: 3,
      epicSkins: 15,
      price: "$750",
      available: true
    },
    {
      name: "DarkPhoenix",
      rank: "Master",
      level: 150,
      region: "Europe",
      legendaryGuns: 18,
      mythicGuns: 4,
      legendarySkins: 6,
      mythicSkins: 1,
      epicSkins: 11,
      price: "$180",
      available: true
    },
    {
      name: "ThunderClaw",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 40,
      mythicGuns: 8,
      legendarySkins: 9,
      mythicSkins: 3,
      epicSkins: 14,
      price: "$420",
      available: true
    },
    {
      name: "VortexShadow",
      rank: "Legendary",
      level: 185,
      region: "USA",
      legendaryGuns: 14,
      mythicGuns: 3,
      legendarySkins: 7,
      mythicSkins: 2,
      epicSkins: 13,
      price: "$220",
      available: true
    },
    {
      name: "PhantomEdge",
      rank: "Master",
      level: 155,
      region: "Europe",
      legendaryGuns: 22,
      mythicGuns: 5,
      legendarySkins: 7,
      mythicSkins: 1,
      epicSkins: 12,
      price: "$250",
      available: true
    },
    {
      name: "IronShadow",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 25,
      mythicGuns: 6,
      legendarySkins: 8,
      mythicSkins: 2,
      epicSkins: 14,
      price: "$300",
      available: true
    },
    {
      name: "StormBreaker",
      rank: "Pro",
      level: 200,
      region: "USA",
      legendaryGuns: 18,
      mythicGuns: 3,
      legendarySkins: 5,
      mythicSkins: 2,
      epicSkins: 10,
      price: "$220",
      available: true
    },
    {
      name: "NightFang",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 35,
      mythicGuns: 7,
      legendarySkins: 9,
      mythicSkins: 3,
      epicSkins: 16,
      price: "$450",
      available: true
    },
    {
      name: "SilverBlade",
      rank: "Master",
      level: 200,
      region: "Europe",
      legendaryGuns: 16,
      mythicGuns: 3,
      legendarySkins: 7,
      mythicSkins: 0,
      epicSkins: 12,
      price: "$200",
      available: true
    },
    {
      name: "CrimsonShadow",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 20,
      mythicGuns: 5,
      legendarySkins: 8,
      mythicSkins: 2,
      epicSkins: 14,
      price: "$300",
      available: true
    },
    {
      name: "ObsidianFist",
      rank: "Pro",
      level: 130,
      region: "USA",
      legendaryGuns: 12,
      mythicGuns: 2,
      legendarySkins: 6,
      mythicSkins: 1,
      epicSkins: 10,
      price: "$120",
      available: true
    },
    {
      name: "DragonClaw",
      rank: "Legendary",
      level: 200,
      region: "Asia",
      legendaryGuns: 150,
      mythicGuns: 25,
      legendarySkins: 10,
      mythicSkins: 4,
      epicSkins: 25,
      price: "$900",
      available: true
    },
    {
      name: "ShadowFang",
      rank: "Master",
      level: 160,
      region: "USA",
      legendaryGuns: 9,
      mythicGuns: 2,
      legendarySkins: 7,
      mythicSkins: 1,
      epicSkins: 12,
      price: "$100",
      available: true
    },
    {
      name: "IceBlade",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 130,
      mythicGuns: 22,
      legendarySkins: 9,
      mythicSkins: 3,
      epicSkins: 15,
      price: "$850",
      available: true
    },
    {
      name: "ThunderStrike",
      rank: "Pro",
      level: 115,
      region: "USA",
      legendaryGuns: 10,
      mythicGuns: 2,
      legendarySkins: 5,
      mythicSkins: 1,
      epicSkins: 9,
      price: "$90",
      available: true
    },
    {
      name: "NightRaven",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 55,
      mythicGuns: 12,
      legendarySkins: 9,
      mythicSkins: 3,
      epicSkins: 16,
      price: "$600",
      available: true
    },
    {
      name: "IronClaw",
      rank: "Master",
      level: 150,
      region: "Europe",
      legendaryGuns: 8,
      mythicGuns: 2,
      legendarySkins: 6,
      mythicSkins: 1,
      epicSkins: 12,
      price: "$80",
      available: true
    },
    {
      name: "ShadowWolf",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 22,
      mythicGuns: 6,
      legendarySkins: 8,
      mythicSkins: 2,
      epicSkins: 14,
      price: "$350",
      available: true
    },
    {
      name: "BlazeFang",
      rank: "Pro",
      level: 120,
      region: "USA",
      legendaryGuns: 14,
      mythicGuns: 3,
      legendarySkins: 5,
      mythicSkins: 1,
      epicSkins: 10,
      price: "$100",
      available: true
    },
    {
      name: "SteelPhoenix",
      rank: "Legendary",
      level: 200,
      region: "Asia",
      legendaryGuns: 152,
      mythicGuns: 15,
      legendarySkins: 10,
      mythicSkins: 3,
      epicSkins: 15,
      price: "$880",
      available: true
    },
    {
      name: "DarkWolf",
      rank: "Master",
      level: 145,
      region: "USA",
      legendaryGuns: 25,
      mythicGuns: 5,
      legendarySkins: 6,
      mythicSkins: 2,
      epicSkins: 11,
      price: "$180",
      available: true
    },
    {
      name: "ThunderWolf",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 14,
      mythicGuns: 3,
      legendarySkins: 9,
      mythicSkins: 2,
      epicSkins: 14,
      price: "$250",
      available: true
    },
    {
      name: "PhantomFist",
      rank: "Pro",
      level: 110,
      region: "USA",
      legendaryGuns: 8,
      mythicGuns: 1,
      legendarySkins: 5,
      mythicSkins: 1,
      epicSkins: 9,
      price: "$70",
      available: true
    },
    {
      name: "CrimsonPhoenix",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 160,
      mythicGuns: 22,
      legendarySkins: 10,
      mythicSkins: 3,
      epicSkins: 15,
      price: "$900",
      available: true
    },
    {
      name: "IceFang",
      rank: "Master",
      level: 160,
      region: "Europe",
      legendaryGuns: 9,
      mythicGuns: 2,
      legendarySkins: 7,
      mythicSkins: 1,
      epicSkins: 12,
      price: "$100",
      available: true
    },
    {
      name: "SteelFang",
      rank: "Legendary",
      level: 200,
      region: "USA",
      legendaryGuns: 12,
      mythicGuns: 3,
      legendarySkins: 8,
      mythicSkins: 2,
      epicSkins: 14,
      price: "$220",
      available: true
    },
    {
      name: "ShadowPhoenix",
      rank: "Pro",
      level: 130,
      region: "USA",
      legendaryGuns: 12,
      mythicGuns: 2,
      legendarySkins: 6,
      mythicSkins: 1,
      epicSkins: 10,
      price: "$120",
      available: true
    }
  ];
  

  const [searchTerm, setSearchTerm] = useState("");

  const filteredAccounts = accounts.filter((account) =>
    account.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
     <main className="min-h-screen bg-black text-white px-6 py-12">
      {/* HEADER */}
      <header className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-purple-500">
          CODM Accounts
        </h1>
        <p className="text-gray-400 mt-3">
          Premium Call of Duty Mobile accounts. Verified. Secure. Ready to play.
        </p>
      </header>
      {/* {search bar} */}
        <div className="max-w-4xl mx-auto mb-12">
        <input
          type="text"
          placeholder="Search account by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="
            w-full
            rounded-lg
            border
            border-purple-600
            bg-black
            px-4
            py-3
            text-white
            placeholder-gray-500
            focus:outline-none
            focus:ring-2
            focus:ring-purple-600
          "
        />
      </div>
      {/* Alt grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {filteredAccounts.length === 0 && (
          <p className="text-gray-400">No accounts found.</p>
        )}

        {filteredAccounts.map((account, index) => (
          <div
            key={index}
            className="rounded-xl border border-zink-500 bg-zink-600 p-4 flex flex-col justify-between"
          >
            <h3 className="mb-2 text-lg font-semibold text-white-400">
              {account.name}
            </h3>

            <p className="text-sm text-gray-300">
              Rank: <span className="text-white">{account.rank}</span>
            </p>
            <p className="text-sm text-gray-300">
              Level: <span className="text-white">{account.level}</span>
            </p>
            <p className="text-sm text-gray-300">
              Region: <span className="text-white">{account.region}</span>
            </p>
            <p className="text-sm text-gray-300">
              Legendary Guns:{" "}
              <span className="text-white">{account.legendaryGuns}</span>
            </p>
            <p className="text-sm text-gray-300">
              Mythic Guns:{" "}
              <span className="text-white">{account.mythicGuns}</span>
            </p>
            <p className="text-sm text-gray-300">
              Legendary Skins:{" "}
              <span className="text-white">{account.legendarySkins}</span>
            </p>
            <p className="text-sm text-gray-300">
              Mythic Skins:{" "}
              <span className="text-white">{account.mythicSkins}</span>
            </p>
            <p className="text-sm text-gray-300">
              Epic Skins:{" "}
              <span className="text-white">{account.epicSkins}</span>
            </p>

            <p className="mt-3 text-xl font-bold">
              {account.price}
            </p>

           {/* <div className="hidden bg-green-600"></div> */}

            {/* STATUS + BUTTON */}
            <div className="mt-4 flex flex-col items-center gap-3">
             <span
                   className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                     account.available
                       ? "bg-green-600/20 text-green-400"
                       : "inline-block rounded px-3 py-1 text-xs font-semibold text-white bg-red-600"
                   }`}
                   >
                    {account.available ? "Available" : "Sold"}
                  </span>

              {account.available && (
                <a
                  href={`/order?game=codm&account=${encodeURIComponent(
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
          <section id="contact" className="mt-20 max-w-3xl mx-auto text-center">
  <h2 className="text-3xl font-bold mb-4">Contact Us Before Ordering</h2>
  <p className="text-gray-400 mb-8">
    Have questions about an account or want more details before purchasing?
    Reach out to us directly. We respond fast and transparently.
  </p>

  <div className="flex flex-col sm:flex-row gap-4 justify-center">
    <a
      href="mailto:spacetac.io@gmail.com"
      className="bg-zinc-800 hover:bg-zinc-700 px-6 py-3 rounded-lg"
    >
      📧 Email Us
    </a>

     <div className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg transition-colors duration-200 text-white">
             💬 DM on Discord: <span className="font-semibold">space_tac</span>
         </div>
  </div>
</section>

<footer className="mt-20 border-t border-gray-800 pt-8 text-center text-gray-400">
  <p className="mb-4">
    © {new Date().getFullYear()} SpaceTAC. All rights reserved.
  </p>

  <div className="flex justify-center gap-6">
    <a href="/how-it-works" className="hover:text-white">
      How It Works
    </a>

    <a href="#contact" className="hover:text-white">
      Contact
    </a>
  </div>
</footer>
    </main>
  );
}