import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import useReveal from './components/useReveal.js'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Events from './pages/Events.jsx'
import EventDetail from './pages/EventDetail.jsx'
import Competition from './pages/Competition.jsx'
import Contact from './pages/Contact.jsx'
import Dmca from './pages/Dmca.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  useReveal()
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/competition" element={<Competition />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dmca" element={<Dmca />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
