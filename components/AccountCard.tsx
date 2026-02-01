type Props = {
  title: string;
  highlights: string[];
  price: string;
  available: boolean;
};

export default function AccountCard({
  title,
  highlights,
  price,
  available,
}: Props) {
  return (
    <div className="border border-gray-800 rounded-lg p-6 bg-black">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      <ul className="text-gray-400 mb-4 list-disc list-inside">
        {highlights.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul> 

      <p className="mb-4">
        <span className="text-gray-400">Price:</span>{" "}
        <span className="text-white font-semibold">{price}</span>
      </p>

      <p
        className={`mb-4 ${
          available ? "text-green-400" : "text-red-400"
        }`}
      >
        {available ? "Available" : "Sold"}
      </p>

      <a
        href= {"/order?account=${encodeURLComponent(title)}"}
        className="px-5 py-2 bg-white text-black rounded-lg fount-medium hover:bg-gray-200 transition"
      >
        Proceed to Order
      </a>


    </div>
  );
}