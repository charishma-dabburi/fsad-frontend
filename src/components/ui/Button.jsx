export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  className = '',
  ...props
}) {
  const styles = {
    primary:
      'bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-300 dark:focus:ring-brand-900',
    secondary:
      'bg-white text-brand-700 border border-brand-200 hover:bg-brand-50 focus:ring-brand-200 dark:bg-slate-800 dark:text-brand-100 dark:border-slate-700 dark:hover:bg-slate-700',
    ghost:
      'bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
    danger:
      'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300 dark:focus:ring-red-900',
  }

  return (
    <button
      type={type}
      className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
