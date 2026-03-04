import { useState, useEffect } from 'react'

const links = ['work', 'about', 'skills', 'contact']

export default function Nav() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB'))
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-green-dark bg-bg/90 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <span className="glow-sm text-xs tracking-widest">
          [ENKHTAIWAN.EXE]{' '}
          <span style={{ animation: 'blink 1s step-end infinite' }}>▮</span>
        </span>

        <div className="flex gap-8">
          {links.map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="text-[0.72rem] tracking-widest text-green-dim uppercase no-underline transition-colors duration-200 hover:text-green hover:glow-sm"
            >
              ./{s}
            </a>
          ))}
        </div>

        <span className="text-[0.7rem] text-green-dark tracking-wide">{time}</span>
      </div>
    </nav>
  )
}
