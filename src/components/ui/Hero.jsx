import React from 'react'

function Hero() {
  return (
    <section className="text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap items-center">
          <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
            <h2 className="text-sm title-font text-gray-500 tracking-widest">LAHORE EATS</h2>
            <h1 className="text-gray-900 text-3xl title-font font-medium mb-4">Lahore Ki Mashhoor Spicy Biryani</h1>
            <p className="leading-relaxed mb-4">Lahore ki mashhoor spicy biryani, raita ke sath. 30 min me garam garam ghar pe.</p>
            <div className="flex mb-4">
              <span className="title-font font-medium text-2xl text-gray-900">Rs. 450</span>
              <button className="flex ml-auto text-white bg-orange-500 border-0 py-2 px-6 focus:outline-none hover:bg-orange-600 rounded">Add to Cart</button>
            </div>
          </div>
          <img alt="Chicken Biryani" className="lg:w-1/2 w-full h-80 object-cover object-center rounded-lg" src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800" />
        </div>
      </div>
    </section>
  )
}

export default Hero