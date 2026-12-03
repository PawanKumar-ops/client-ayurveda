/** Branded loading state for admin pages. `fullScreen` covers the viewport (session/route loading). */
export default function AdminLoader({ label = 'Loading…', fullScreen = false }: { label?: string; fullScreen?: boolean }) {
  const content = (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-4">
      <div className="relative size-12">
        <span className="absolute inset-0 rounded-full border-2 border-ink/10" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-green" />
        <img src="https://res.cloudinary.com/g4d4xft3/image/upload/v1796300230/logo.png" alt="" className="absolute inset-2 m-auto size-8 object-contain" />
      </div>
      <p className="text-[13px] text-ink/60">{label}</p>
    </div>
  )
  if (fullScreen) return <div className="grid min-h-screen place-items-center bg-cream-soft">{content}</div>
  return (
    <div className="py-6">
      <div className="mb-8 flex justify-center">{content}</div>
      {/* skeleton preview of the content that is loading */}
      <div className="grid animate-pulse grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => <div key={i} className="h-24 rounded-2xl bg-ink/[0.06]" />)}
      </div>
      <div className="mt-4 animate-pulse space-y-2 rounded-2xl bg-white p-4">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-9 rounded-lg bg-ink/[0.05]" />)}
      </div>
    </div>
  )
}
