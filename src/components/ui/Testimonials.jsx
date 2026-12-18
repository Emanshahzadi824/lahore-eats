import React from 'react'

function Testimonials() {
  const reviews = [
    { name: "Ayesha - Lahore", text: "Biryani bohat mazedar thi, 25 min me aa gayi. Garam bhi thi." },
    { name: "Eshaal - DHA Lahore", text: "Zinger bilkul crispy tha. Family Deal best hai, paisa wasool." },
    { name: "Nallain - Model Town", text: "Pizza ka cheese bohat acha tha. Delivery bhi fast thi." },
  ]
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <h1 className="text-3xl font-medium text-gray-900 text-center mb-12">Testimonials</h1>
        <div className="flex flex-wrap -m-4">
          {reviews.map((r) => (
            <div key={r.name} className="p-4 md:w-1/3 w-full">
              <div className="h-full bg-gray-100 p-8 rounded">
                <p className="leading-relaxed mb-6">"{r.text}"</p>
                <span className="font-medium text-gray-900">{r.name}</span>
                <p className="text-orange-500">⭐⭐⭐⭐⭐</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials