
const categories = [
  { name: "Plastic", icon: "🧴" },
  { name: "Glass", icon: "🍾" },
  { name: "Biological", icon: "🌱" },
  { name: "Paper", icon: "📄" },
  { name: "Cardboard", icon: "📦" },
  { name: "Battery", icon: "🔋" },
  { name: "Foil", icon: "🥫" },
  { name: "Metal", icon: "⚙️" },
  { name: "Clothes", icon: "👕" },
  { name: "Textile Trash", icon: "🧵" },
  { name: "Egg Packaging", icon: "🥚" },
  { name: "Shoes", icon: "👟" },
  { name: "Diapers", icon: "🧷" },
];

function WasteCategories() {
  return (
    <section id="categories" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Supported Categories
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            13 Waste Categories
          </h2>
          <p className="mt-4 text-gray-500">
            Explore the waste categories our models can recognize.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {categories.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-emerald-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="text-4xl">{item.icon}</div>
              <h3 className="mt-4 font-semibold text-gray-800">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WasteCategories;
