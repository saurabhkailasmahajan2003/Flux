import { Camera, BriefcaseBusiness, Send } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const links = [
    { label: 'Work', to: '/work' },
    { label: 'Services', to: '/services' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ]

  return (
    <footer className="bg-gray-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:p-9">
          <div className="grid md:grid-cols-[1.2fr_1fr_1fr] gap-10">
            <div>
              <Link to="/" className="flex items-center gap-1.5 text-2xl font-black tracking-[0.06em] text-white">
                Flux IT Works
                <span className="h-1.5 w-1.5 rounded-full bg-[#663de6]" />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-white/65 max-w-sm">
                Digital partner for Web Apps, Mobile Apps, CRM platforms, Custom Software, AI,
                Cloud, and Automation services.
              </p>
              <div className="mt-5 inline-flex rounded-full border border-[#663de6]/45 px-3 py-1 text-xs uppercase tracking-[0.16em] text-[#9f85f8]">
                Open for projects
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/45">Navigate</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {links.map(link => (
                  <Link key={link.to} to={link.to} className="text-sm text-white/70 hover:text-[#663de6] transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/45">Contact</p>
              <p className="mt-4 text-sm text-white/70">hello@fluxstudio.dev</p>
              <p className="mt-1 text-sm text-white/70">+91 98765 43210</p>
              <div className="mt-5 flex gap-3">
                {[
                  { Icon: Send, label: 'Twitter' },
                  { Icon: BriefcaseBusiness, label: 'LinkedIn' },
                  { Icon: Camera, label: 'Instagram' },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    className="h-9 w-9 rounded-lg border border-white/15 flex items-center justify-center text-white/70 hover:border-[#663de6] hover:text-[#663de6] transition-colors"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/45">
          <p>© 2025 Flux. All rights reserved.</p>
          <p>Crafted by Flux Studio</p>
        </div>
      </div>
    </footer>
  )
}