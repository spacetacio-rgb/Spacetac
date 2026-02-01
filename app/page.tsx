import Image from "next/image";

export default function Home() {
  const games = [
  {
    name: "codm",
    title: "Call of Duty Mobile",
    image: "/codmv3.0.jpg",
    desc: "High-rank CODM accounts,",
  },
    {
    name: "efootball",
    title: "eFootball",
    image: "/efootballv3.0.jpg",
    desc: "Top teams with elite ratings",
  },
  {
    name: "fortnite",
    title: "Fortnite",
    image: "/fortnitev3.0.jpg",
    desc: "Rare skins, competitive-ready ",
  },

];

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold">SpaceTAC</h1>
        <p className="text-gray-400 mt-2">
          Reliable marketplace for premium game accounts
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        {games.map((game) => (
          <div
            key={game.name}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg"
          >
            <div className="relative w-full h-48">
             <Image
              src={game.image}
              alt={game.name}
              fill
              className="object-cover"
              priority
            />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold">{game.title}</h2>
              <p className="text-gray-400 text-sm mt-2">{game.desc}</p>
              <a
                  href={`/games/${game.name}`}
                className="mt-4 block text-center w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg"
                >
                View Accounts
              </a>
            </div>
          </div>
        ))}
      </section>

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


<section className="mt-24 max-w-4xl mx-auto px-4">
  <h2 className="text-3xl font-bold text-center mb-10">
    How It Works & Buyer Assurance
  </h2>

  <div className="grid md:grid-cols-2 gap-8">
    <div className="bg-zinc-900 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-3">How Delivery Works</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        After contacting us and confirming availability, account details are
        delivered directly via secure email or Discord. Delivery is fast and
        handled manually to ensure accuracy.
      </p>
    </div>

    <div className="bg-zinc-900 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-3">Account Safety</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        All accounts are verified before delivery. Full access is provided,
        including login credentials and recovery details where applicable.
      </p>
    </div>

    <div className="bg-zinc-900 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-3">Support & Assistance</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        If you encounter any issues after delivery, support is available to
        assist with access or clarification. Communication remains open after
        purchase.
      </p>
    </div>

    <div className="bg-zinc-900 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-3">Refund Policy</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        Due to the digital nature of game accounts, refunds are handled on a
        case by case basis. Any issues must be reported immediately after
        delivery.
      </p>
    </div>
  </div>
</section>

      <footer className="text-center text-gray-500 text-sm mt-16">
        © {new Date().getFullYear()} SpaceTAC. All rights reserved.
      </footer>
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