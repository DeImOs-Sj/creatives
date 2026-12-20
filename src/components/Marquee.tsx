const WORDS = ['Digital Marketing', 'Social Media Management', 'Graphic Design', 'Brand Identity', 'Content']

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="ink-bg overflow-hidden py-5 text-paper" aria-hidden>
      <div className="flex w-max animate-marquee">
        {[0, 1].map((i) => (
          <ul key={i} className="flex shrink-0 items-center">
            {row.map((w, idx) => (
              <li key={`${i}-${idx}`} className="flex items-center">
                <span className="px-8 text-sm font-semibold uppercase tracking-[0.35em] md:text-base">
                  {w}
                </span>
                <span className="block h-3 w-3 rounded-[45%_55%_50%_50%] bg-paper" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
