import { projects } from '../data'

function ProjectCard({ project, delay }) {
  return (
    <div className={`pcard fu d${delay} p-6 cursor-pointer`}>
      <div className="flex justify-between items-start mb-4">
        <span className="text-[0.65rem] text-green-dark">[{project.id}]</span>
        <div className="flex items-center gap-3">
          <span
            className="text-[0.6rem]"
            style={{
              color: project.status === 'LIVE' ? 'var(--amber)' : 'var(--green-dim)',
              textShadow: project.status === 'LIVE' ? '0 0 6px var(--amber)' : 'none',
            }}
          >
            {project.status === 'LIVE' ? '● ' : '◆ '}{project.status}
          </span>
          <span className="text-[0.6rem] text-green-dark">{project.year}</span>
        </div>
      </div>

      <div className="font-vt text-[1.4rem] tracking-wide mb-3">
        {project.name}
        <span className="text-green-dim" style={{ animation: 'blink 1s step-end infinite' }}>_</span>
      </div>

      <p className="text-[0.78rem] text-green-dim leading-relaxed mb-4">{project.desc}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>

      <div className="text-[0.7rem] text-green-dark tracking-wide">
        $ ./view_case_study.sh --id={project.id} →
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="work" className="px-6 py-20 max-w-5xl mx-auto">
      <div className="mb-10">
        <div className="text-[0.65rem] text-green-dark tracking-widest mb-2">// SECTION_02</div>
        <div className="font-vt glow text-[clamp(2rem,5vw,3.5rem)] tracking-wide">SELECTED_WORK/</div>
        <div className="mt-2 text-[0.75rem] text-green-dim">$ ls -la ./projects | grep FEATURED</div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={Math.min(i + 1, 6)} />
        ))}
      </div>
    </section>
  )
}
