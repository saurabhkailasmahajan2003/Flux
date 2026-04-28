import { useState } from 'react'
import {
  Bot,
  Cloud,
  Cog,
  Database,
  Laptop,
  Smartphone,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Testimonials from '../components/Testimonials'

const overviewItems = [
  {
    title: 'Work',
    brief: 'See selected projects, design thinking, and measurable outcomes.',
    to: '/work',
  },
  {
    title: 'Services',
    brief: 'Understand what Flux delivers across strategy, design, and build.',
    to: '/services',
  },
  {
    title: 'About',
    brief: 'Learn who we are, how we work, and what drives our approach.',
    to: '/about',
  },
  {
    title: 'Contact',
    brief: 'Share your idea and get a clear next-step plan from our team.',
    to: '/contact',
  },
]

const homeServices = [
  {
    title: 'Web Applications',
    desc: 'Scalable and fast web apps tailored to your business operations.',
    icon: Laptop,
  },
  {
    title: 'Mobile Applications',
    desc: 'Beautiful and reliable mobile experiences for iOS and Android.',
    icon: Smartphone,
  },
  {
    title: "CRM's",
    desc: 'Custom CRM systems to manage leads, pipeline, and customer lifecycle.',
    icon: Database,
  },
  {
    title: 'Custom Softwares',
    desc: 'Purpose-built internal tools designed around your exact workflows.',
    icon: Cog,
  },
  {
    title: 'AI Services',
    desc: 'AI-powered features, copilots, and automations for modern teams.',
    icon: Bot,
  },
  {
    title: 'Cloud Services',
    desc: 'Cloud architecture, migration, and optimization for performance.',
    icon: Cloud,
  },
  {
    title: 'Automation Services',
    desc: 'Workflow automation that removes repetitive tasks and saves time.',
    icon: Workflow,
  },
]

export default function HomePage() {
  const [activeService, setActiveService] = useState(homeServices[0])

  return (
    <>
      <Hero />
      <Marquee />
      <section className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#663de6]">Our Services</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-black text-black">Services at a Glance</h2>
              <p className="mt-3 text-black/65 max-w-2xl">
                Pick a service to preview how we approach delivery and outcomes.
              </p>
            </div>
            <Link to="/services" className="text-sm font-semibold text-[#663de6] hover:underline">
              View all services
            </Link>
          </div>

          <div className="mt-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
            <div className="grid gap-2.5">
              {homeServices.map((service) => {
                const Icon = service.icon
                const isActive = activeService.title === service.title
                return (
                  <button
                    key={service.title}
                    type="button"
                    onClick={() => setActiveService(service)}
                    className={`text-left rounded-xl border px-4 py-3 transition-all duration-200 flex items-center gap-3 ${
                      isActive
                        ? 'border-[#663de6] bg-[#f4f0ff] shadow-[0_8px_18px_rgba(102,61,230,0.14)]'
                        : 'border-black/10 bg-white hover:border-[#663de6]/45'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-[#663de6]' : 'text-black/65'}`} />
                    <h3 className="text-sm md:text-base font-semibold text-black">{service.title}</h3>
                  </button>
                )
              })}
            </div>

            <article className="rounded-3xl border border-black/10 bg-[#fafafa] p-6 md:p-8 transition-all duration-200">
              <div className="inline-flex rounded-full bg-[#663de6]/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#663de6]">
                Selected Service
              </div>
              <h3 className="mt-4 text-2xl md:text-3xl font-black text-black">{activeService.title}</h3>
              <p className="mt-4 text-black/70 leading-relaxed max-w-xl">{activeService.desc}</p>

              <div className="mt-6 grid sm:grid-cols-3 gap-3">
                {['Discovery', 'Design & Build', 'Launch & Support'].map((phase) => (
                  <div key={phase} className="rounded-xl border border-black/10 bg-white px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-black/45">{phase}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full bg-[#663de6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#7a57eb] transition-colors"
                >
                  Discuss this service
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center rounded-full border border-black/20 px-5 py-2.5 text-sm font-semibold text-black hover:border-[#663de6] hover:text-[#663de6] transition-colors"
                >
                  Full service details
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-black">Quick Overview</h2>
          <p className="mt-3 text-black/65 max-w-2xl">
            This home page is your overview. Open each section page for detailed briefs.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {overviewItems.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="rounded-2xl border border-black/10 bg-[#fafafa] p-5 transition-all hover:border-[#663de6] hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-semibold text-black">{item.title}</h3>
                <p className="mt-2 text-sm text-black/65">{item.brief}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />
    </>
  )
}
