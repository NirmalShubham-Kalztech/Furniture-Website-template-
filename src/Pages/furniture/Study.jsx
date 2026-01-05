export default function Study() {
  return (
    <div className="px-12 py-10">
      <h1 className="text-4xl font-serif mb-4">Study Furniture</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="border p-4">
            <div className="h-40 bg-gray-200 mb-3 flex items-center justify-center">
              Study Table
            </div>
            <h3 className="font-semibold">Study Desk {i}</h3>
            <p className="text-sm text-gray-500">₹ 12,000</p>
          </div>
        ))}
      </div>
    </div>
  );
}
