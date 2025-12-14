export default function About() {
  return (
    <div className="min-h-screen bg-slate-100 px-6 py-16">
      <div className="max-w-6xl mx-auto flex flex-col gap-20">

        {/* Hero Section */}
        <div className="flex flex-col gap-6 max-w-3xl">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            About <span className="text-indigo-600">MyApp</span>
          </h1>
          <p className="text-lg text-gray-600">
            We build fast, scalable, and beautiful web applications using modern
            technologies like React and Tailwind CSS.
          </p>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div className="flex flex-col gap-5">
            <h2 className="text-3xl font-semibold text-gray-900">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to help developers and businesses create clean,
              maintainable, and user-friendly interfaces without unnecessary
              complexity.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe great UI is not about flashy design — it’s about clarity,
              performance, and usability.
            </p>
          </div>

          {/* Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-4">Why Choose Us?</h3>
            <ul className="flex flex-col gap-3 text-gray-600">
              <li>⚡ Fast development</li>
              <li>🎯 Clean architecture</li>
              <li>📱 Fully responsive layouts</li>
              <li>🧩 Scalable components</li>
            </ul>
          </div>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-indigo-600">50+</div>
            <div className="text-gray-600 mt-1">Projects</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-indigo-600">10k+</div>
            <div className="text-gray-600 mt-1">Users</div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold text-indigo-600">99%</div>
            <div className="text-gray-600 mt-1">Satisfaction</div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-indigo-600 text-white p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-semibold">
            Want to work with us?
          </div>
          <button className="px-8 py-3 bg-white text-indigo-600 rounded-lg font-medium hover:bg-gray-100 transition">
            Contact Us
          </button>
        </div>

      </div>
    </div>
  )
}

