import React from 'react'

function Menu() {
  const items = [
    { name: "Chicken Biryani", price: "Rs. 450", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800", desc: "Spicy biryani, raita ke sath" },
    { name: "Zinger Burger", price: "Rs. 550", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800", desc: "Crispy zinger, cheese ke sath" },
    { name: "Chicken Pizza", price: "Rs. 999", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800", desc: "Cheesy pizza, extra topping" },
    { name: "Chicken Shawarma", price: "Rs. 350", img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800", desc: "Garlic sauce wala shawarma" },
  ]

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <h1 className="text-3xl font-medium text-gray-900 text-center mb-12">Our Menu</h1>
        <div className="flex flex-wrap -m-4">
          {items.map((item) => (
            <div key={item.name} className="lg:w-1/4 md:w-1/2 p-4 w-full">
              <img alt={item.name} className="h-48 w-full object-cover rounded-lg" src={item.img} />
              <h2 className="text-lg text-gray-900 font-medium mt-3">{item.name}</h2>
              <p className="text-sm text-gray-500">{item.desc}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="font-bold text-gray-900">{item.price}</span>
                <button className="text-white bg-orange-500 px-4 py-1 rounded">Add</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu