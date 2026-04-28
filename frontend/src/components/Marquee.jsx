const tags = ['Strategy', 'Design', 'Development', 'Branding', 'Motion', 'UX', 'Product']

export default function Marquee() {
  return (
    <section className="overflow-hidden border-y border-black/10 py-5 bg-white">
      <div className="marquee-track flex w-max min-w-full items-center gap-7">
        {[...tags, ...tags, ...tags].map((item, index) => (
          <span key={`${item}-${index}`} className="text-sm uppercase tracking-[0.18em] text-black/65">
            {item}
            <span className="ml-7 text-[#663de6]">•</span>
          </span>
        ))}
      </div>
    </section>
  )
}