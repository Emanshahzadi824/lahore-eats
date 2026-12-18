import React from 'react'
import{Link} from 'react-router-dom'

function Header() {
  return (
    <header className="text-gray-600 body-font bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <span className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
          <span className="text-2xl">🍔</span>
          <span className="ml-2 text-xl font-bold">Lahore Eats</span>
        </span>
        <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
          <Link to="/" className="mr-5 hover:text-orange-500">Home</Link>
          <Link to="/menu" className="mr-5 hover:text-orange-500">Menu</Link>
          <Link to="/deals" className="mr-5 hover:text-orange-500">Deals</Link>
          <Link to="/testimonials" className="mr-5 hover:text-orange-500">Testimonials</Link>
          <Link to="/contact" className="mr-5 hover:text-orange-500">Contact</Link>
        </nav>
        <button className="inline-flex items-center bg-orange-500 border-0 py-2 px-5 focus:outline-none hover:bg-orange-600 rounded text-white mt-4 md:mt-0">
          Order Now
        </button>
      </div>
    </header>
  )
}

export default Header