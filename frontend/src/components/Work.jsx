import { useEffect, useRef } from 'react'

const projects = [
  {
    name: 'Zenith - Brand Identity',
    category: 'Brand Identity',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #ebe4ff 52%, #f8f6ff 100%)',
    tag: 'Brand Identity',
  },
  {
    name: 'Orion - Web Platform',
    category: 'Platform',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #dfd4ff 52%, #f4f1ff 100%)',
    tag: 'Web Platform',
  },
  {
    name: 'Nova - Mobile App',
    category: 'Product',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #efeaff 52%, #f7f5ff 100%)',
    tag: 'Mobile App',
  },
  {
    name: 'Stratos - SaaS Dashboard',
    category: 'Analytics',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #e7e0ff 52%, #f7f4ff 100%)',
    tag: 'SaaS Dashboard',
  },
]

export default function Work() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.reveal')
    els?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" className="py-24 md:py-28 px-6 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-black">Selected Work</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <div
              key={p.name}
              className="reveal group cursor-pointer"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className="relative overflow-hidden transition-all duration-500 rounded-2xl border border-black/10 bg-white group-hover:-translate-y-1 group-hover:border-[#663de6] group-hover:shadow-[0_0_30px_rgba(102,61,230,0.2)]"
              >
                <div className="h-64 w-full relative overflow-hidden" style={{ background: p.gradient }}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(102,61,230,0.16),transparent_45%)]" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 text-xs tracking-wide uppercase rounded-full bg-white/80 text-[#663de6] border border-[#663de6]/35">
                      {p.tag}
                    </span>
                  </div>
                </div>

                <div className="p-7">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold mb-1 text-black">{p.name}</h3>
                      <p className="text-xs tracking-widest uppercase text-black/55">{p.category}</p>
                    </div>
                    <span className="text-xl transition-transform duration-300 group-hover:translate-x-1 text-[#663de6]">→</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}