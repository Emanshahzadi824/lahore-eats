import React from 'react'

function Footer() {
  return (
    <footer className="text-gray-600 body-font bg-gray-100">
      <div className="container px-5 py-8 mx-auto flex items-center sm:flex-row flex-col">
        <span className="flex title-font font-medium items-center text-gray-900">
          <span className="text-2xl">🍔</span>
          <span className="ml-2 text-xl">Lahore Eats</span>
        </span>
        <p className="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
          © 2026 Lahore Eats — Main Boulevard, Gulberg, Lahore
        </p>
        <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center">
          <span className="text-sm text-gray-600 mr-4">📞 0300-1234567</span>
          <span className="text-sm text-gray-600">⏰ 12 PM - 12 AM</span>
        </span>
      </div>
    </footer>
  )
}

export default Footer