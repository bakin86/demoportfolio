import { useState } from 'react'

const FORMSPREE_ID = 'xdalqgov'

const SENDING_STEPS = [
  '> Initializing secure connection...',
  '> Encrypting payload...',
  '> Sending to hello@enkhtaiwan.dev...',
  '> MESSAGE DELIVERED ✓',
]

export default function Contact() {
  const [name,    setName]    = useState('')
  const [email,   setEmail]   = useState('')
  const [message, setMessage] = useState('')
  const [lines,   setLines]   = useState([])
  const [sent,    setSent]    = useState(false)
  const [error,   setError]   = useState('')

  const handleSend = async () => {
    setError('')
    setLines([])

    // Animate steps while submitting
    let i = 0
    const animate = setInterval(() => {
      i++
      setLines(SENDING_STEPS.slice(0, Math.min(i, 3))) // hold at step 3 until response
    }, 500)

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })

      clearInterval(animate)

      if (res.ok) {
        setLines(SENDING_STEPS) // show all 4 steps including ✓
        setTimeout(() => setSent(true), 600)
      } else {
        const data = await res.json()
        setLines([])
        setError(data?.errors?.[0]?.message || '> ERROR: Submission failed. Try again.')
      }
    } catch (err) {
      clearInterval(animate)
      setLines([])
      setError('> ERROR: Network failure. Check connection.')
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-green-dark"
      style={{ background: 'rgba(0,255,65,0.015)' }}
    >
      <div className="px-6 py-20 max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Left */}
        <div>
          <div className="text-[0.65rem] text-green-dark tracking-widest mb-2">// SECTION_05</div>
          <div className="font-vt glow text-[clamp(2rem,4vw,3.2rem)] tracking-wide leading-tight mb-6">
            CONNECT.<br />COLLABORATE.<br />CREATE.
          </div>
          <p className="text-[0.78rem] text-green-dim leading-relaxed max-w-sm">
            Available for full-time roles, consulting, and exciting side projects.
            Expected response time: &lt; 24h.
          </p>
          <div className="mt-6 text-[0.72rem] text-green-dark leading-[2.5]">
            <div>// hello@enkhtaiwan.dev</div>
            <div>// github.com/enkhtaiwan</div>
            <div>// linkedin.com/in/enkhtaiwan</div>
          </div>
        </div>

        {/* Form */}
        <div className="ascii-box p-7" data-label="// send_message.sh">
          {!sent ? (
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-[0.65rem] text-green-dark mb-1.5">NAME:</div>
                <input
                  placeholder="your_name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <div className="text-[0.65rem] text-green-dark mb-1.5">EMAIL:</div>
                <input
                  type="email"
                  placeholder="user@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <div className="text-[0.65rem] text-green-dark mb-1.5">MESSAGE:</div>
                <textarea
                  rows={4}
                  placeholder="// write your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {lines.length > 0 && (
                <div className="text-[0.7rem] text-green-dim leading-loose">
                  {lines.map((l, i) => (
                    <div key={i} style={{ color: l.includes('✓') ? 'var(--amber)' : undefined }}>
                      {l}
                    </div>
                  ))}
                </div>
              )}

              {error && (
                <div className="text-[0.7rem] leading-loose" style={{ color: '#ff4141' }}>
                  {error}
                </div>
              )}

              <button
                className="btn w-full text-center"
                onClick={handleSend}
                disabled={lines.length > 0 && !error}
                style={{ opacity: lines.length > 0 && !error ? 0.5 : 1, cursor: lines.length > 0 && !error ? 'not-allowed' : 'pointer' }}
              >
                {lines.length > 0 && !sent ? '[ SENDING... ]' : '[ ./send --encrypt → ]'}
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="font-vt glow-amber text-[3rem] mb-4">SUCCESS</div>
              <pre className="text-[0.7rem] text-green-dim leading-loose">
{`+---------------------------+
|  MESSAGE SENT SUCCESSFULLY|
|  RESPONSE ETA: < 24HRS    |
+---------------------------+`}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
