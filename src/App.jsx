import React from 'react'
import Hero from './components/ui/Hero'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
import Menu from './components/ui/Menu'
import CTA from './components/ui/CTA'
import Testimonials from './components/ui/Testimonials'
import Pricing from './components/ui/Pricing'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Contact from './pages/Contact'
import Home from './pages/Home'
import MenuPage from './pages/Menu'
import Deals from './pages/Deals'
import TestimonialsPage from './pages/Testimonials'

function App() {
  return (
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/deals" element={<Deals />} />
      <Route path="/testimonials" element={<TestimonialsPage />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer />
  </BrowserRouter>
)
}

export default App
