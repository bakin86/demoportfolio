import Cursor   from './components/Cursor'
import Nav      from './components/Nav'
import Hero     from './components/Hero'
import Ticker   from './components/Ticker'
import Projects from './components/Projects'
import About    from './components/About'
import Skills   from './components/Skills'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

export default function App() {
  return (
    <>
      {/* CRT sweep line */}
      <div className="scan-sweep" />

      <Cursor />
      <Nav />

      <main>
        <Hero />
        <Ticker />
        <Projects />
        <About />
        <Ticker />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
