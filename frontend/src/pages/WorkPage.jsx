import Work from '../components/Work'

export default function WorkPage() {
  return (
    <>
      <section className="px-6 pt-6 pb-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-[#663de6]">Work Brief</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-black text-black">Selected Work</h1>
          <p className="mt-3 max-w-2xl text-black/65">
            A curated set of projects showing how Flux solves business problems through strategy,
            interface design, and product development.
          </p>
        </div>
      </section>
      <Work />
    </>
  )
}
