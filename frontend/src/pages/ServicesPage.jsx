import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, Cloud, Cog, Database, Laptop, Smartphone, Workflow } from 'lucide-react'

const serviceCatalog = [
  {
    title: 'Web Applications',
    icon: Laptop,
    summary: 'Scalable, secure web platforms built for performance and growth.',
    details:
      'From customer portals to complex internal products, we engineer web applications with clean architecture, strong UX, and long-term maintainability.',
    deliverables: ['Product planning', 'UI system', 'Frontend + backend', 'Testing + deployment'],
  },
  {
    title: 'Mobile Applications',
    icon: Smartphone,
    summary: 'High-quality iOS and Android app experiences with fast iteration.',
    details:
      'We design and build mobile apps that are intuitive, responsive, and aligned with your business goals, from MVP launch to scaled production.',
    deliverables: ['User flows', 'App design', 'Cross-platform build', 'Store readiness'],
  },
  {
    title: "CRM's",
    icon: Database,
    summary: 'Custom CRM systems that match your real sales and service workflow.',
    details:
      'Instead of forcing your team into generic tools, we create CRM experiences around your pipeline, reporting style, and customer lifecycle.',
    deliverables: ['Lead pipeline', 'Role-based access', 'Custom dashboards', 'Automation rules'],
  },
  {
    title: 'Custom Softwares',
    icon: Cog,
    summary: 'Purpose-built business software for operations, teams, and scale.',
    details:
      'We build software tailored to your process, helping remove manual bottlenecks, reduce errors, and unify disconnected systems.',
    deliverables: ['Requirement mapping', 'Architecture', 'Feature development', 'Versioned rollout'],
  },
  {
    title: 'AI Services',
    icon: Bot,
    summary: 'Practical AI integrations that improve speed, support, and insight.',
    details:
      'From AI assistants and smart search to document automation and prediction workflows, we help you use AI where it creates measurable value.',
    deliverables: ['AI opportunity mapping', 'Model integration', 'Guardrails + QA', 'Performance tuning'],
  },
  {
    title: 'Cloud Services',
    icon: Cloud,
    summary: 'Cloud architecture and migration for reliability and cost efficiency.',
    details:
      'We modernize infrastructure, optimize workloads, and set up secure cloud systems designed for uptime, observability, and growth.',
    deliverables: ['Infrastructure design', 'Migration planning', 'Monitoring setup', 'Cost optimization'],
  },
  {
    title: 'Automation Services',
    icon: Workflow,
    summary: 'Workflow automation to reduce repetitive tasks and manual overhead.',
    details:
      'We connect tools, trigger processes, and automate repetitive operations so your team can focus on higher-value strategic work.',
    deliverables: ['Workflow audit', 'Automation design', 'Tool integrations', 'Ops handover'],
  },
]

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(serviceCatalog[0])

  return (
    <>
      <section className="px-6 pt-6 pb-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-[#663de6]">Services Brief</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-black text-black">Services Designed Around Your Business Needs</h1>
          <p className="mt-3 max-w-3xl text-black/65 leading-relaxed">
            Flux delivers end-to-end digital services from product strategy to deployment.
            Select a service below to explore exactly what we do, what you get, and how each
            engagement creates measurable impact.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.72fr_1.28fr] gap-6">
          <aside className="rounded-2xl border border-black/10 bg-[#fafafa] p-4 h-fit lg:sticky lg:top-24">
            <p className="px-2 pb-2 text-xs uppercase tracking-[0.18em] text-black/45">Choose a service</p>
            {serviceCatalog.map((service) => {
              const Icon = service.icon
              const isActive = activeService.title === service.title
              return (
                <button
                  type="button"
                  key={service.title}
                  onClick={() => setActiveService(service)}
                  className={`w-full text-left rounded-xl border px-4 py-3 transition-all duration-200 flex items-start gap-3 mb-2 ${
                    isActive
                      ? 'border-[#663de6] bg-[#f4f0ff] shadow-[0_10px_20px_rgba(102,61,230,0.14)]'
                      : 'border-black/10 bg-white hover:border-[#663de6]/40'
                  }`}
                >
                  <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${isActive ? 'text-[#663de6]' : 'text-black/60'}`} />
                  <div>
                    <h3 className="text-sm font-semibold text-black">{service.title}</h3>
                    <p className="mt-1 text-xs text-black/60 line-clamp-2">{service.summary}</p>
                  </div>
                </button>
              )
            })}
          </aside>

          <article className="rounded-3xl border border-black/10 bg-white p-7 md:p-9">
            <p className="text-xs uppercase tracking-[0.2em] text-[#663de6]">Service Detail</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-black">{activeService.title}</h2>
            <p className="mt-4 text-black/70 leading-relaxed max-w-3xl">{activeService.details}</p>

            <div className="mt-7 grid sm:grid-cols-2 gap-3">
              {activeService.deliverables.map((item) => (
                <div key={item} className="rounded-xl border border-black/10 bg-[#fafafa] px-4 py-3 text-sm text-black/80">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-black/10 bg-[#f7f3ff] p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#663de6]">Engagement model</p>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Most services run in phased sprints: discovery, execution, QA, and rollout.
                This keeps delivery fast while maintaining quality and clear visibility.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-[#663de6] px-6 py-3 text-sm font-semibold text-white hover:bg-[#7a57eb] transition-colors"
              >
                Start This Service
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center rounded-full border border-black/20 px-6 py-3 text-sm font-semibold text-black/90 hover:border-[#9f85f8] hover:text-[#663de6] transition-colors"
              >
                See Related Work
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
