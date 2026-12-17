type Step = { title: string; text: string; time?: string }

/** A process as plain lines: what happens, what you get, how long it takes.
 *  Shared by Home, /designer and /trainer. No icons, no numbered circles; the
 *  order of the list already says it is a sequence. */
export default function ProcessLines({ id, heading, intro, steps }: { id?: string; heading: string; intro?: string; steps: Step[] }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <div className="grid12 mb-10 items-end lg:mb-14">
          <h2 className="lg:col-span-7">{heading}</h2>
          {intro && <p className="max-w-[46ch] text-muted-foreground lg:col-span-5">{intro}</p>}
        </div>
        <ol className="rows">
          {steps.map((s) => (
            <li key={s.title} className="grid12 !gap-y-1 py-6">
              <h3 className="lg:col-span-4">{s.title}</h3>
              <p className="max-w-[52ch] text-muted-foreground lg:col-span-5">{s.text}</p>
              {s.time && <p className="meta lg:col-span-3 lg:pt-1 lg:text-end">{s.time}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
