export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-100 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col gap-20">

        {/* Header */}
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold text-gray-900">
            Get in <span className="text-indigo-600">Touch</span>
          </h1>
          <p className="text-gray-600 text-lg mt-4 leading-relaxed">
            Have a question, idea, or project in mind?  
            We’d love to hear from you.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">Contact Details</h2>
              <div className="flex flex-col gap-3 text-gray-600">
                <p>📍 New Delhi, India</p>
                <p>📧 support@myapp.com</p>
                <p>📞 +91 98765 43210</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h2 className="text-2xl font-semibold mb-4">Working Hours</h2>
              <p className="text-gray-600">
                Monday – Friday: 9:00 AM – 6:00 PM  
                <br />
                Saturday – Sunday: Closed
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>

            <form className="flex flex-col gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>

              <button
                type="submit"
                className="mt-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>

        {/* Footer Note */}
        <div className="text-center text-gray-500 text-sm">
          We usually respond within 24 hours.
        </div>

      </div>
    </div>
  )
}
