import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Stats, Features } from './components/Sections'
import Classes from './components/Classes'
import Register from './components/Register'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Classes />
      <Register />
      <Footer />
    </>
  )
}