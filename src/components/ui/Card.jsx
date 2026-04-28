export default function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/70 bg-white/90 p-5 shadow-soft backdrop-blur-sm transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900/80 ${className}`}
    >
      {children}
    </div>
  )
}
