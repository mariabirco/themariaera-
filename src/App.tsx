import { About } from './components/About'
import { Connect } from './components/Connect'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Offerings } from './components/Offerings'
import { Pillars } from './components/Pillars'
import { Testimonials } from './components/Testimonials'

function App() {
  return (
    <div className="site">
      <Hero />
      <main>
        <Pillars />
        <About />
        <Offerings />
        <Testimonials />
        <Connect />
      </main>
      <Footer />
    </div>
  )
}

export default App
