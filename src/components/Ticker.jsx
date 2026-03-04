import { marqueeItems } from '../data'

export default function Ticker() {
  return (
    <div className="overflow-hidden border-t border-b border-green-dark py-2" style={{ background: 'rgba(0,255,65,0.03)' }}>
      <div className="mq-track">
        {marqueeItems.map((item, i) => (
          <span
            key={i}
            className="px-4 text-[0.72rem] tracking-widest"
            style={{ color: item === '//' ? 'var(--green-dark)' : 'var(--green-dim)' }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
