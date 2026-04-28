import { useState, useRef, useEffect } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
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

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="py-24 md:py-28 px-6"
      style={{ background: '#fff' }}
      ref={sectionRef}
    >
      <div className="max-w-2xl mx-auto">
        <div className="reveal text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black mb-5 text-black">Start a Project</h2>
          <p className="text-black/65 leading-relaxed">
            Have an idea? Let's build something great together.
          </p>
        </div>

        <div className="reveal" style={{ transitionDelay: '0.15s' }}>
          {submitted ? (
            <div className="text-center py-16 rounded-2xl border border-black/10 bg-[#fafafa]">
              <div className="text-4xl mb-4 text-[#663de6]">✦</div>
              <h3 className="text-xl font-bold mb-3 text-black">Message Received</h3>
              <p className="text-black/65">Thanks for reaching out. We will be in touch soon.</p>
            </div>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-black/10 bg-[#fafafa] px-4 py-3 text-black outline-none focus:border-[#663de6]"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-black/10 bg-[#fafafa] px-4 py-3 text-black outline-none focus:border-[#663de6]"
                />
              </div>
              <textarea
                rows={6}
                placeholder="Message"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-black/10 bg-[#fafafa] px-4 py-3 text-black outline-none focus:border-[#663de6]"
              />
              <button
                type="submit"
                className="w-full rounded-xl py-4 text-sm font-semibold tracking-wide uppercase transition-all bg-[#663de6] text-white hover:bg-[#7a57eb]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}