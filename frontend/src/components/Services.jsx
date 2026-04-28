import { useEffect, useRef } from 'react'
import { AppWindow, Megaphone, MonitorSmartphone, MousePointer2, Palette, Sparkles } from 'lucide-react'

const services = [
  { title: 'Brand Strategy', desc: 'Positioning and narrative that sharpen your competitive edge.', icon: Megaphone },
  { title: 'UI/UX Design', desc: 'High-converting digital interfaces with intuitive user flow.', icon: MousePointer2 },
  { title: 'Web Development', desc: 'Fast, scalable, and maintainable websites and web apps.', icon: AppWindow },
  { title: 'Mobile Apps', desc: 'Cross-platform experiences users love to open every day.', icon: MonitorSmartphone },
  { title: 'Motion Design', desc: 'Meaningful motion systems for product and brand storytelling.', icon: Sparkles },
  { title: 'Digital Marketing', desc: 'Performance-oriented campaigns with measurable growth.', icon: Palette },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    const items = sectionRef.current?.querySelectorAll('.reveal')
    items?.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-28 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="reveal text-4xl md:text-5xl font-black text-black mb-12">What We Do</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <article
                key={service.title}
                className="reveal rounded-2xl border border-black/10 bg-[#fafafa] p-6 transition-all duration-300 hover:border-l-4 hover:border-l-[#663de6]"
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <Icon className="h-5 w-5 text-[#663de6]" />
                <h3 className="mt-4 text-xl font-semibold text-black">{service.title}</h3>
                <p className="mt-2 text-black/65">{service.desc}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}