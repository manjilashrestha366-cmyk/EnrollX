import React from 'react'

export const Nav = () => {
  return (
   <>
   <section className="NavBar">
  <nav className="bg-white shadow-md sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16">
        <div className="flex items-center">
          <div className="flex-shrink-0 flex items-center">
            <i className="fas fa-graduation-cap text-blue-600 text-2xl mr-2" />
            <span className="text-xl font-bold text-gray-800">EnrollX</span>
          </div>
        </div>
        <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
          <a href="#hero" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">Home</a>
          <a href="#choose-path" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">Offers</a>          <a href="#about-us" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">About Us</a>
          <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">Contact</a>
        </div>
        <div className="-mr-2 flex items-center md:hidden">
          <button type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
            <span className="sr-only">Open main menu</span>
            <i className="fas fa-bars" />
          </button>
        </div>
      </div>
    </div>
  </nav>
</section>


   </>
  )
}
