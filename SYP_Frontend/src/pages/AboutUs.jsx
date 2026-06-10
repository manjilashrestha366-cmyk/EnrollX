
export const AboutUs = () => {
  return (
    <>
    <section id="about-us" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="w-full h-80 md:h-[420px] rounded-2xl bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400 text-sm">
                Image Placeholder
              </span>
            </div>

            <div>
              <span className="inline-block text-sm text-indigo-600 font-medium uppercase tracking-wide mb-3">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">About Us</h2>
              </span>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Building a smarter <br className="hidden sm:block" />
                academic experience
              </h3>

              <p className="text-gray-700 leading-relaxed mb-4">
                We focus on simplifying academic workflows while empowering
                students and administrators through a unified platform.
              </p>

              <p className="text-gray-700 leading-relaxed">
                Our approach emphasizes clarity, accountability, and systems
                designed for long-term institutional growth.
              </p>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default AboutUs;



