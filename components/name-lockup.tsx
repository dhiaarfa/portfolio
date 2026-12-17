/** The name in Latin and Arabic on one line, the site's one signature
 *  animation (see .lockup in globals.css). Each slot holds both scripts; the
 *  "out" one is only seen during the swap on load. Pure CSS, so it plays
 *  before hydration and is static under reduced motion. Decorative: the name
 *  is already the first link in the header. */
export default function NameLockup({ className = "" }: { className?: string }) {
  const latin = <span lang="en">Dhia</span>
  const arabic = <span lang="ar" dir="rtl">{"ضياء"}</span>
  return (
    <div className={`lockup ${className}`} aria-hidden="true">
      <div className="lockup-slot lockup-slot-start">
        <span className="is-in">{latin}</span>
        <span className="is-out">{arabic}</span>
      </div>
      <div className="lockup-slot lockup-slot-end">
        <span className="is-in">{arabic}</span>
        <span className="is-out">{latin}</span>
      </div>
    </div>
  )
}