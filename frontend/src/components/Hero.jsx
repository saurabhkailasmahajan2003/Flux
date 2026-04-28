import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const serviceHighlights = [
  'Web Applications',
  'Mobile Applications',
  "CRM's",
  'Custom Softwares',
  'AI Services',
  'Cloud Services',
  'Automation Services',
]

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.2 }
    )
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-[72vh] overflow-hidden flex items-center px-6 pt-2 pb-10"
    >
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -top-20 -left-28 h-[420px] w-[420px] rounded-full bg-[#663de6]/25 blur-[120px] orb-float" />
      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#663de6]/20 blur-[120px] orb-float-delay" />
      <div ref={heroRef} className="relative max-w-7xl mx-auto w-full reveal">
        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 xl:gap-12 items-end">
          <div className="relative">
            <div className="absolute -left-3 h-24 w-1 rounded-full bg-[#663de6]" />
            <p className="pl-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#663de6]">
              Services-Led Digital Partner
            </p>

            <h1 className="mt-5 text-[2rem] sm:text-5xl xl:text-6xl font-black leading-[0.96] tracking-[-0.025em] text-black">
              Build Smarter
              <br />
              Digital Systems.
              <br />
              Scale Faster.
            </h1>

            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-black/70">
              Flux provides end-to-end technology services for modern businesses,
              from product engineering to intelligent automation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white bg-[#663de6] hover:bg-[#7a57eb] transition-all"
              >
                Explore Services
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold border border-black/20 text-black hover:border-[#663de6] hover:text-[#663de6] transition-all"
              >
                Start a Project
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 max-w-2xl">
              {serviceHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-medium text-black/75"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative lg:pb-6">
            <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-[0_18px_50px_rgba(24,24,27,0.08)]">
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">Core Service Groups</p>
              <div className="mt-3 space-y-2.5">
                {[
                  'Build: Web Applications, Mobile Applications, Custom Softwares',
                  "Operate: CRM's, Cloud Services, Automation Services",
                  'Scale: AI Services, workflows, and data-driven improvements',
                ].map(step => (
                  <div key={step} className="rounded-lg border border-black/10 bg-[#fafafa] px-3.5 py-2.5 text-xs sm:text-sm text-black/80">
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-black/10 bg-[#663de6] p-4 text-white rotate-[-1.5deg]">
              <p className="text-xs uppercase tracking-[0.2em] text-white/75">What You Get</p>
              <p className="mt-2 text-xl font-black">One team. All critical services.</p>
              <p className="mt-2 text-sm text-white/85">
                Strategy, build, cloud, AI, and automation delivered in one cohesive execution model.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}