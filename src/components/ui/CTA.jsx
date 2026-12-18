import React from 'react'

function CTA() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-medium text-gray-900">Bhook Lagi Hai? Abhi Order Karo</h1>
          <p className="text-gray-500 mt-2">Apna naam aur address likho, 30 min me khana ghar pe.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <input placeholder="Apna Naam" className="w-64 bg-gray-100 rounded border px-4 py-2" />
          <input placeholder="Phone Number" className="w-64 bg-gray-100 rounded border px-4 py-2" />
          <input placeholder="Address - Lahore" className="w-64 bg-gray-100 rounded border px-4 py-2" />
          <button className="text-white bg-orange-500 px-8 py-2 rounded hover:bg-orange-600">Order Now</button>
        </div>
      </div>
    </section>
  )
}

export default CTA