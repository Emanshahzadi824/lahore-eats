import React from 'react'

function Pricing() {
  return (
    <section className="text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-24 mx-auto">
        <h1 className="text-3xl font-medium text-gray-900 text-center mb-12">Special Deals</h1>
        <div className="flex flex-wrap -m-4">
          
          <div className="p-4 xl:w-1/3 md:w-1/2 w-full">
            <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col">
              <h2 className="text-sm tracking-widest title-font mb-1 font-medium">SINGLE DEAL</h2>
              <h1 className="text-5xl text-gray-900 pb-4 mb-4 border-b border-gray-200">Rs. 450</h1>
              <p className="flex items-center text-gray-600 mb-2">1 Chicken Biryani</p>
              <p className="flex items-center text-gray-600 mb-2">1 Cold Drink</p>
              <p className="flex items-center text-gray-600 mb-6">Free Delivery</p>
              <button className="flex items-center mt-auto text-white bg-orange-500 border-0 py-2 px-4 w-full focus:outline-none hover:bg-orange-600 rounded">Order Now</button>
            </div>
          </div>

          <div className="p-4 xl:w-1/3 md:w-1/2 w-full">
            <div className="h-full p-6 rounded-lg border-2 border-orange-500 flex flex-col">
              <h2 className="text-sm tracking-widest title-font mb-1 font-medium">FAMILY DEAL</h2>
              <h1 className="text-5xl text-gray-900 pb-4 mb-4 border-b border-gray-200">Rs. 1299</h1>
              <p className="flex items-center text-gray-600 mb-2">2 Biryani + 2 Zinger</p>
              <p className="flex items-center text-gray-600 mb-2">1 Large Pizza</p>
              <p className="flex items-center text-gray-600 mb-6">2 Cold Drinks Free</p>
              <button className="flex items-center mt-auto text-white bg-orange-500 border-0 py-2 px-4 w-full focus:outline-none hover:bg-orange-600 rounded">Order Now</button>
            </div>
          </div>

          <div className="p-4 xl:w-1/3 md:w-1/2 w-full">
            <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col">
              <h2 className="text-sm tracking-widest title-font mb-1 font-medium">PARTY DEAL</h2>
              <h1 className="text-5xl text-gray-900 pb-4 mb-4 border-b border-gray-200">Rs. 2499</h1>
              <p className="flex items-center text-gray-600 mb-2">4 Biryani + 4 Zinger</p>
              <p className="flex items-center text-gray-600 mb-2">2 Large Pizza</p>
              <p className="flex items-center text-gray-600 mb-6">4 Cold Drinks Free</p>
              <button className="flex items-center mt-auto text-white bg-orange-500 border-0 py-2 px-4 w-full focus:outline-none hover:bg-orange-600 rounded">Order Now</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Pricing