import { useState, useEffect } from 'react'
import MatrixCanvas from './MatrixCanvas'

const ASCII_NAME = `
███████╗███╗   ██╗██╗  ██╗██╗  ██╗████████╗
██╔════╝████╗  ██║██║ ██╔╝██║  ██║╚══██╔══╝
█████╗  ██╔██╗ ██║█████╔╝ ███████║   ██║   
██╔══╝  ██║╚██╗██║██╔═██╗ ██╔══██║   ██║   
███████╗██║ ╚████║██║  ██╗██║  ██║   ██║   
╚══════╝╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   

 █████╗ ██╗██╗    ██╗ █████╗ ███╗   ██╗
██╔══██╗██║██║    ██║██╔══██╗████╗  ██║
███████║██║██║ █╗ ██║███████║██╔██╗ ██║
██╔══██║██║██║███╗██║██╔══██║██║╚██╗██║
██║  ██║██║╚███╔███╔╝██║  ██║██║ ╚████║
╚═╝  ╚═╝╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝  ╚═══╝`.trim()

const ROLES = [
  '> FULL-STACK ENGINEER',
  '> UI CRAFTSPERSON',
  '> OPEN SOURCE CONTRIBUTOR',
  '> DESIGN SYSTEMS ARCHITECT',
]

const SOCIALS = ['GitHub', 'LinkedIn', 'Dribbble', 'Twitter']

function useAsciiReveal(text, speed = 12) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      setShown(text.slice(0, i))
      i += 3
      if (i > text.length) { setShown(text); clearInterval(t) }
    }, speed)
    return () => clearInterval(t)
  }, [text, speed])
  return shown
}

function useTypewriter(strings, typingSpeed = 55, deleteSpeed = 30, pause = 1800) {
  const [display, setDisplay] = useState('')
  useEffect(() => {
    let idx = 0, ci = 0, deleting = false, timer
    const tick = () => {
      const target = strings[idx % strings.length]
      if (!deleting) {
        ci++
        setDisplay(target.slice(0, ci))
        if (ci === target.length) { deleting = true; timer = setTimeout(tick, pause); return }
      } else {
        ci--
        setDisplay(target.slice(0, ci))
        if (ci === 0) { deleting = false; idx++; timer = setTimeout(tick, 300); return }
      }
      timer = setTimeout(tick, deleting ? deleteSpeed : typingSpeed)
    }
    timer = setTimeout(tick, 1500)
    return () => clearTimeout(timer)
  }, [])
  return display
}

export default function Hero() {
  const ascii = useAsciiReveal(ASCII_NAME)
  const role  = useTypewriter(ROLES)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 px-6"
    >
      <MatrixCanvas />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Boot log */}
        <div className="fu d1 mb-6 text-[0.7rem] text-green-dark leading-loose">
          <div>SYSTEM BOOT... <span className="text-green-dim">OK</span></div>
          <div>LOADING PORTFOLIO_v3.2.1... <span className="text-green-dim">OK</span></div>
          <div>
            INITIALIZING USER SESSION...{' '}
            <span className="glow-amber">WELCOME</span>
          </div>
        </div>

        {/* ASCII name */}
        <pre className="fu d2 glow overflow-x-auto" style={{ fontSize: 'clamp(0.35rem, 1.1vw, 0.72rem)', lineHeight: 1.15, letterSpacing: '0.05em' }}>
          {ascii}
        </pre>

        {/* Typewriter role */}
        <div className="fu d3 mt-6 text-base tracking-widest">
          <span className="text-green-dim">{role}</span>
          <span className="glow-sm ml-0.5" style={{ animation: 'blink 1s step-end infinite' }}>▮</span>
        </div>

        {/* Info block */}
        <div className="fu d4 ascii-box inline-block mt-7 px-5 py-4 min-w-[340px]" data-label="// SYSTEM_INFO">
          <div className="text-[0.75rem] leading-[2.2] text-green-dim">
            <div><span className="text-green-dark">STATUS    </span><span className="text-green">■</span> AVAILABLE FOR HIRE</div>
            <div><span className="text-green-dark">LOCATION  </span>ULAANBAATAR, MN</div>
            <div><span className="text-green-dark">EXP       </span>6+ YEARS</div>
            <div><span className="text-green-dark">STACK     </span>REACT / NODE / TS / GO</div>
          </div>
        </div>

        {/* CTAs */}
        <div className="fu d5 flex flex-wrap gap-4 mt-7">
          <a href="#work"    className="btn">[ VIEW_WORK → ]</a>
          <a href="#contact" className="btn">[ CONTACT_ME → ]</a>
        </div>

        {/* Socials */}
        <div className="fu d6 flex flex-wrap gap-5 mt-6 text-[0.7rem] text-green-dark">
          {SOCIALS.map((s) => (
            <a key={s} href="#"
               className="no-underline transition-colors duration-200 hover:text-green">
              // {s.toUpperCase()}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-6 text-[0.65rem] text-green-dark" style={{ animation: 'blink 2s step-end infinite' }}>
        ▼ SCROLL TO CONTINUE
      </div>
    </section>
  )
}
