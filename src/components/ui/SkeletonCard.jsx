export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white/70 p-5 dark:border-slate-700 dark:bg-slate-800/60">
      <div className="mb-3 h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mb-2 h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mb-6 h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="h-9 w-24 rounded bg-slate-200 dark:bg-slate-700" />
    </div>
  )
}
