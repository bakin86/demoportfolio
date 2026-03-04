import { skills, techList } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-20 max-w-5xl mx-auto">
      <div className="mb-10">
        <div className="text-[0.65rem] text-green-dark tracking-widest mb-2">// SECTION_04</div>
        <div className="font-vt glow text-[clamp(2rem,5vw,3.5rem)] tracking-wide">SKILLS.JSON</div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Proficiency bars */}
        <div className="ascii-box p-6" data-label="// proficiency_levels">
          <div className="text-[0.7rem] text-green-dim mb-5">$ ./benchmark --all</div>
          <div className="flex flex-col gap-5">
            {skills.map((s, i) => (
              <div key={s.name}>
                <div className="flex justify-between text-[0.72rem] text-green-dim mb-1.5">
                  <span>{s.name}</span>
                  <span>{s.pct}%</span>
                </div>
                <div className="load-bar">
                  <div
                    className="load-bar-fill"
                    style={{ '--pct': `${s.pct}%`, '--delay': `${i * 0.15}s` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="ascii-box p-6" data-label="// tech_stack[]">
          <div className="text-[0.7rem] text-green-dim mb-5">$ npm list --depth=0</div>
          <div className="flex flex-wrap gap-2.5">
            {techList.map((t) => (
              <span key={t} className="tag cursor-default">{t}</span>
            ))}
          </div>
          <div className="mt-7 text-[0.65rem] text-green-dark leading-loose">
            <div>✓ {techList.length} technologies listed</div>
            <div>✓ All packages up to date</div>
            <div>✓ 0 vulnerabilities found</div>
          </div>
        </div>
      </div>
    </section>
  )
}
