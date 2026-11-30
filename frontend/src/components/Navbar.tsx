function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-green-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-xl text-white">
            ♻
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">
              Waste<span className="text-emerald-600">Classify</span>
            </h1>
            <p className="text-xs text-gray-500">Smart Waste Recognition</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <a href="#" className="transition hover:text-emerald-600">
            Home
          </a>

          <a href="#about" className="transition hover:text-emerald-600">
            About
          </a>

          <a href="#categories" className="transition hover:text-emerald-600">
            Categories
          </a>

          <a href="#evaluation" className="transition hover:text-emerald-600">
            Model Evaluation
          </a>

          <a href="#history" className="transition hover:text-emerald-600">
            History
          </a>
        </div>

        <a
          href="#classifier"
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
