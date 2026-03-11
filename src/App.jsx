import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Stats      from './components/Stats'
import Products   from './components/Products'
import HowItWorks from './components/HowItWorks'
import Impact     from './components/Impact'
import Clients    from './components/Clients'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50 text-cream-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Products />
        <HowItWorks />
        <Impact />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
