import About from '../components/About'

export default function AboutPage() {
  return (
    <>
      <section className="px-6 pt-6 pb-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-[#663de6]">About Brief</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-black text-black">Who Is Flux</h1>
          <p className="mt-3 max-w-2xl text-black/65">
            Flux is a modern creative and product agency focused on clarity, quality, and outcomes.
            We partner closely with clients from discovery to launch.
          </p>
        </div>
      </section>
      <About />
    </>
  )
}
