import Link from "next/link";

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12 max-w-4xl mx-auto">
      <Link href="/" className="text-gray-400 hover:text-white">
        ← Back to Home
      </Link>

      <h1 className="text-4xl font-bold mt-6 mb-8">
        How It Works
      </h1>

      <ol className="space-y-8">
        <li>
          <h2 className="text-2xl font-semibold mb-2">1. Browse Accounts</h2>
          <p className="text-gray-400">
            Visit any game category to see available accounts. Each account is
            carefully reviewed before listing.
          </p>
        </li>

        <li>
          <h2 className="text-2xl font-semibold mb-2">2. Contact Us</h2>
          <p className="text-gray-400">
            Before payment, contact us via email or Discord to confirm
            availability, price, and details.
          </p>
        </li>

        <li>
          <h2 className="text-2xl font-semibold mb-2">3. Secure Payment</h2>
          <p className="text-gray-400">
            Payments are handled securely. We support international payments and
            multiple currencies.
          </p>
        </li>

        <li>
          <h2 className="text-2xl font-semibold mb-2">4. Account Delivery</h2>
          <p className="text-gray-400">
            Once payment is confirmed, account details are delivered promptly
            with full access provided.
          </p>
        </li>

        <li>
          <h2 className="text-2xl font-semibold mb-2">5. Support</h2>
          <p className="text-gray-400">
            Need help after delivery? Contact us anytime via Discord or email.
          </p>
        </li>
      </ol>
    </main>
  );
}