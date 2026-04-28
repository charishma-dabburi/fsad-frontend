import { NavLink } from 'react-router-dom'

export default function AppShell({ title, links, children, rightAction }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full border-b border-slate-200 bg-white/70 p-5 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80 md:w-64 md:border-b-0 md:border-r">
        <h1 className="mb-4 text-xl font-bold text-brand-700 dark:text-brand-300">{title}</h1>
        <nav className="flex gap-2 md:flex-col">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-200'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-300">ScholarTrack Portal</p>
          {rightAction}
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
