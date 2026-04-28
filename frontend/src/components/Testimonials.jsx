import { useEffect, useRef } from 'react'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "Flux didn't just build us a website — they built us a brand presence. The results were immediate and measurable.",
    name: 'Sarah Chen',
    company: 'Zenith Ventures',
    initials: 'SC',
    color: '#663de6',
  },
  {
    quote: "Working with Flux felt like having a world-class design team embedded in our company. Truly exceptional work.",
    name: 'Marcus Williams',
    company: 'Orion Systems',
    initials: 'MW',
    color: '#663de6',
  },
  {
    quote: "From strategy to launch in 8 weeks. The attention to detail was unlike anything we'd experienced before.",
    name: 'Priya Sharma',
    company: 'Nova Labs',
    initials: 'PS',
    color: '#663de6',
  },
]

export default function Testimonials() {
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
    <section
      id="testimonials"
      className="py-32 px-6"
      style={{ background: '#fff' }}
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-black text-center">What Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="reveal p-7 relative rounded-2xl border border-black/10 bg-[#fafafa]"
              style={{
                transitionDelay: `${i * 0.1}s`,
              }}
            >
              <Quote className="h-6 w-6 mb-4 text-[#663de6]" />
              <p className="text-sm leading-relaxed mb-8 text-black/70 italic">{t.quote}</p>
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: `linear-gradient(135deg, ${t.color}, #2a2a2a)` }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-black">{t.name}</div>
                  <div className="text-xs text-black/55">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}