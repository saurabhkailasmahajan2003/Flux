import Contact from '../components/Contact'

export default function ContactPage() {
  return (
    <>
      <section className="px-6 pt-6 pb-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-[#663de6]">Contact Brief</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-black text-black">Start Your Project</h1>
          <p className="mt-3 max-w-2xl text-black/65">
            Tell us what you are building, the timeline you have in mind, and where you need
            support. We will reply with a practical next-step approach.
          </p>
        </div>
      </section>
      <Contact />
    </>
  )
}
