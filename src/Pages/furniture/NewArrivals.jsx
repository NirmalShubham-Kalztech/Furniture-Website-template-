export default function NewArrivals() {
  return (
    <div className="px-12 py-10">
      <h1 className="text-4xl font-serif mb-4">New Arrivals</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="border p-4">
            <div className="h-40 bg-gray-200 mb-3 flex items-center justify-center">
              New Product
            </div>
            <h3 className="font-semibold">Latest Design {i}</h3>
            <p className="text-sm text-gray-500">₹ 30,000</p>
          </div>
        ))}
      </div>
    </div>
  );
}
