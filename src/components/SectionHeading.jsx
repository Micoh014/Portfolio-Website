export default function SectionHeading({ label, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center'

  return (
    <div className={`mb-12 md:mb-16 ${alignment}`}>
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
        {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 ${
            align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {description}
        </p>
      )}
      <div
        className={`mt-6 h-1 w-12 rounded-full bg-brand-600 dark:bg-brand-400 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  )
}
