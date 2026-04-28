import { useEffect, useRef } from 'react'

const stats = [
  { value: '120+', label: 'Projects' },
  { value: '8 Years', label: 'Experience' },
  { value: '40+ Clients', label: 'Trusted By' },
  { value: '12 Awards', label: 'Recognition' },
]

export default function About() {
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
    <section id="about" className="py-24 md:py-28 px-6 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <h2 className="text-4xl md:text-5xl font-black text-black mb-7">About Flux</h2>
            <p className="text-black/70 leading-relaxed mb-5">
              Flux is a modern creative agency helping ambitious companies launch and scale digital
              products with clarity, speed, and craft.
            </p>
            <p className="text-black/65 leading-relaxed">
              Our multidisciplinary team blends strategy, design, and engineering to create meaningful
              experiences that align business goals with human needs.
            </p>
          </div>

          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(s => (
                <div
                  key={s.label}
                  className="rounded-2xl p-6 md:p-7 border border-black/10 bg-[#fafafa]"
                >
                  <span className="text-3xl md:text-4xl font-black text-[#663de6]">{s.value}</span>
                  <span className="mt-2 text-xs uppercase tracking-[0.14em] text-black/55">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}