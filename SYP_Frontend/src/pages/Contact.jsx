
export const Contact = () => {
  return (
    <>
    <section id="contact" className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Don't Hesitate to Inquire
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Contact us to learn more about our platform and offerings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Contact Information
              </h3>

              <div className="space-y-3 text-sm text-gray-700">
                <p>📞 +1 (234) 567-8900</p>
                <p>✉️ enrollx.2025@edu.np</p>
                <p>💬 WhatsApp available</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Contact Form
              </h3>

              <form className="space-y-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-3 py-2 border rounded-md"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-3 py-2 border rounded-md"
                />
                <textarea
                  rows={2}
                  placeholder="Your Message"
                  className="w-full px-3 py-2 border rounded-md"
                />
                <button className="w-full bg-blue-600 text-white py-2 rounded-md">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact;