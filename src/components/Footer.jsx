export default function Footer() {
  return (
    <footer className="border-t border-green-dark px-6 py-5 flex flex-wrap items-center justify-between gap-3">
      <span className="text-[0.65rem] text-green-dark">
        © 2025 ENKHTAIWAN // ALL_RIGHTS_RESERVED
      </span>
      <span className="text-[0.65rem] text-green-dark">
        BUILT_WITH: REACT + VITE + TAILWIND
        <span className="ml-1" style={{ animation: 'blink 1s step-end infinite' }}>▮</span>
      </span>
    </footer>
  )
}
