export default function Main() {
  return (
    <div className="min-h-screen bg-slate-100 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col gap-24">

        {/* Hero Section */}
        <section className="flex flex-col gap-6 max-w-3xl">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Build <span className="text-indigo-600">Modern</span> Web Experiences
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Create fast, scalable, and beautiful user interfaces using
            React and Tailwind CSS.
          </p>
          <div className="flex gap-4 mt-4">
            <button className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
              Get Started
            </button>
            <button className="px-8 py-3 bg-white border rounded-lg text-gray-700 hover:bg-gray-50 transition">
              Learn More
            </button>
          </div>
        </section>

        {/* Features */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "⚡ Fast",
              desc: "Optimized performance and fast development workflow."
            },
            {
              title: "📱 Responsive",
              desc: "Looks great on mobile, tablet, and desktop screens."
            },
            {
              title: "🎨 Clean Design",
              desc: "Minimal UI focused on usability and clarity."
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        {/* Showcase */}
        <section className="flex flex-col gap-8">
          <h2 className="text-3xl font-semibold text-gray-900">
            Why Choose Us?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white p-10 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Developer Friendly</h3>
              <p className="text-gray-600 leading-relaxed">
                Easy-to-maintain codebase, scalable architecture, and modern
                development practices.
              </p>
            </div>

            <div className="bg-white p-10 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Production Ready</h3>
              <p className="text-gray-600 leading-relaxed">
                Built with best practices to ensure reliability, security,
                and performance.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-indigo-600">100+</div>
            <div className="text-gray-600 mt-1">Components</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-indigo-600">50+</div>
            <div className="text-gray-600 mt-1">Templates</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-indigo-600">99%</div>
            <div className="text-gray-600 mt-1">Performance</div>
          </div>
        </section>

      </div>
    </div>
  )
}
