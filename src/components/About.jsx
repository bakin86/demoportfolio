import { useState, useEffect } from 'react'
import { terminalLines, stats } from '../data'

const ASCII_FACE = `
  ░░░░░▄▄▄▄▀▀▀▀▀▀▀▀▄▄▄▄▄▄░░░░░
  ░░░░░█░░░░▒▒▒▒▒▒▒▒▒▒▒▒░░▀▀▄░░
  ░░░░█░░░▒▒▒▒▒▒░░░░░░░░▒▒▒░░█░
  ░░░█░░░░░░▄██▀▄▄░░░░░▄▄▄░░░░█
  ░▄▀▒▄▄▄▒░█▀▀▀▀▄▄█░░░██▄▄█░░░░█
  █░▒█▒▄░▀▄▄▄▀░░░░░░░░█░░░▒▒▒▒▒█
  █░▒█░█▀▄▄░░░░░█▀░░░░▀▄░░▄▀▀▀▄▒█
  ░█░▀▄░█▄░█▀▄▄░▀░▀▀░▄▄▀░░░░█░░█
  ░░█░░░▀▄▀█▄▄░█▀▀▀▄▄▄▄▀▀█▀██░█░
  ░░░█░░░░██░░▀█▄▄▄█▄▄█▄████░█░░
  ░░░░█░░░░▀▀▄░█░░░█░█▀██████░█░
  ░░░░░▀▄░░░░░▀▀▄▄▄█▄█▄█▄█▄▀░░█░
  ░░░░░░░▀▄▄░▒▒▒▒░░░░░░░░░░▒░░░█`.trim()

export default function About() {
  const [visIdx, setVisIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setVisIdx((i) => Math.min(i + 1, terminalLines.length))
    }, 700)
    return () => clearInterval(t)
  }, [])

  return (
    <section
      id="about"
      className="border-t border-b border-green-dark"
      style={{ background: 'rgba(0,255,65,0.02)' }}
    >
      <div className="px-6 py-20 max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* Terminal */}
        <div>
          <div className="text-[0.65rem] text-green-dark tracking-widest mb-2">// SECTION_03</div>
          <div className="font-vt glow text-[clamp(2rem,4vw,3rem)] tracking-wide mb-8">ABOUT.EXE</div>

          <div className="ascii-box p-5 text-[0.78rem] leading-relaxed" data-label="terminal">
            <div className="text-green-dark text-[0.65rem] mb-3">root@portfolio:~$</div>
            {terminalLines.slice(0, visIdx).map((line, i) => (
              <div key={i} className="mb-2">
                <div>
                  <span className="text-green-dim">~ $ </span>
                  <span className="glow-sm">{line.cmd}</span>
                </div>
                <pre className="ml-4 text-[0.75rem] text-green-dim whitespace-pre-wrap">{line.out}</pre>
              </div>
            ))}
            {visIdx < terminalLines.length && (
              <div>
                <span className="text-green-dim">~ $ </span>
                <span style={{ animation: 'blink 1s step-end infinite' }}>▮</span>
              </div>
            )}
          </div>
        </div>

        {/* Stats + ASCII portrait */}
        <div>
          <div className="text-[0.65rem] text-green-dark tracking-widest mb-3">$ cat ./stats.json</div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {stats.map(({ k, v }) => (
              <div key={k} className="ascii-box p-4 text-center" data-label={k}>
                <div className="font-vt glow text-[2.8rem] leading-none">{v}</div>
                <div className="text-[0.6rem] text-green-dark tracking-widest mt-1">{k}</div>
              </div>
            ))}
          </div>

          <div className="ascii-box p-4" data-label="// profile.ascii">
            <pre className="text-[0.45rem] leading-tight text-green-dim overflow-x-auto">{ASCII_FACE}</pre>
          </div>
        </div>
      </div>
    </section>
  )
}
