import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Work', to: '/work' },
    { label: 'Services', to: '/services' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div
        className="max-w-7xl mx-auto border h-20 px-6 md:px-10 transition-all duration-300"
        style={{
          background: scrolled ? 'rgb(255, 255, 255)' : 'rgb(255, 255, 255)',
          borderColor: 'rgba(0, 0, 0, 0.06)'
        }}
      >
        <div className="h-full flex items-center justify-between gap-6">
          <NavLink to="/" className="group inline-flex items-center gap-2.5 text-black">
            <span className="flex flex-col leading-none">
              <span className="text-[2rem] font-black tracking-[-0.02em] text-black">
                Flux
              </span>
              <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-black/45 group-hover:text-[#663de6] transition-colors duration-200">
                IT Works
              </span>
            </span>
            <span className="mt-[-16px] h-2.5 w-2.5 rounded-full bg-[#663de6] shadow-[0_0_0_4px_rgba(102,61,230,0.12)] group-hover:scale-110 transition-transform duration-200" />
          </NavLink>

          <div className="hidden lg:flex items-center gap-7">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 hover:text-[#663de6] ${isActive ? 'text-[#663de6]' : 'text-black/70'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:block">
            <NavLink
              to="/contact"
              className="inline-flex bg-[#663de6] items-center rounded-xl border border-[#663de6] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#663de3] hover:text-white"
            >
              Start a Project
            </NavLink>
          </div>

          <button
            className="lg:hidden flex flex-col gap-1.5 p-1"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(prev => !prev)}
          >
            <span className="w-6 h-0.5 rounded bg-black" />
            <span className="w-6 h-0.5 rounded bg-black" />
            <span className="w-6 h-0.5 rounded bg-black" />
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden pt-4 mt-4 border-t border-black/10">
            <div className="flex flex-col gap-3">
              {links.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-black/75"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}