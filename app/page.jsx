'use client'
import { useScrollReveal } from '../components/useScrollReveal'
import Navbar      from '../components/Navbar'
import Hero        from '../components/Hero'
import Strip       from '../components/Strip'
import { About, Services, Testimonials } from '../components/Sections'
import Booking     from '../components/Booking'
import Footer      from '../components/Footer'
import { SpeedInsights } from "@vercel/speed-insights/next"

export default function Home() {
  useScrollReveal()

  return (
    <>
      <Navbar />
      <main>
        <SpeedInsights />
        <Hero />
        <Strip />
        <About />
        <Services />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
