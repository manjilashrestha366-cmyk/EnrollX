
export const ChoosePath = () => {
  return (
    <>
    <section id="choose-path" className="py-20 bg-gray-50 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose your path
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tailored experience for every role
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Student Card */}
            <div className="relative bg-white rounded-2xl shadow-lg border h-56 p-8 flex flex-col justify-between">
              <div className="pr-16">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Student Portal
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Access courses, submit assignments, and track academic progress.
                </p>
              </div>
              <span className="absolute bottom-6 right-6 h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center">
                →
              </span>
            </div>

            {/* Admin Card */}
            <div className="relative bg-white rounded-2xl shadow-lg border h-56 p-8 flex flex-col justify-between">
              <div className="pr-16">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  College Console
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Manage enrollments, courses, and academic records efficiently.
                </p>
              </div>
              <span className="absolute bottom-6 right-6 h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center">
                →
              </span>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
 export default ChoosePath;